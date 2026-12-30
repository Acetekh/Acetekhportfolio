// Uploads images to Cloudinary under acetekh/, which is where lib/media.ts looks.
// The file name becomes the id, so ~/Downloads/hero.png is served as /image/hero.png.
// Reads CLOUDINARY_URL from the shell or .env.local. Safe to run again.
// node scripts/upload-images.mjs ~/Downloads/hero.png ~/Downloads/other.png
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { extname, basename } from "node:path";

const FOLDER = "acetekh";

let url = process.env.CLOUDINARY_URL;
if (!url && existsSync(".env.local")) {
  const line = readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith("CLOUDINARY_URL="));
  url = line?.slice("CLOUDINARY_URL=".length).trim().replace(/^["']|["']$/g, "");
}
const m = url?.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
if (!m) {
  console.error("CLOUDINARY_URL is missing or not in the form cloudinary://KEY:SECRET@CLOUD");
  process.exit(1);
}
const [, key, secret, cloud] = m;

const files = process.argv.slice(2).filter((f) => /\.(png|jpe?g|webp|gif|avif)$/i.test(f));
if (!files.length) {
  console.error("Pass the image files to upload");
  process.exit(1);
}
let failed = 0;
for (const file of files) {
  const public_id = `${FOLDER}/${basename(file, extname(file))}`;
  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = `invalidate=true&overwrite=true&public_id=${public_id}&timestamp=${timestamp}`;
  const signature = createHash("sha1").update(toSign + secret).digest("hex");

  const form = new FormData();
  form.append("file", new Blob([readFileSync(file)]), basename(file));
  form.append("public_id", public_id);
  form.append("overwrite", "true");
  form.append("invalidate", "true");
  form.append("timestamp", String(timestamp));
  form.append("api_key", key);
  form.append("signature", signature);

  let res;
  try {
    res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: form, signal: AbortSignal.timeout(300_000) });
  } catch (e) {
    failed++;
    console.log(`FAIL  ${file}: ${e.name === "TimeoutError" ? "timed out" : e.message}`);
    continue;
  }
  const body = await res.json();
  if (res.ok) console.log(`ok    ${file} -> ${body.public_id} (${Math.round(body.bytes / 1024)} KB)`);
  else {
    failed++;
    console.log(`FAIL  ${file}: ${body.error?.message ?? res.status}`);
  }
}
console.log(`\n${files.length - failed}/${files.length} uploaded`);
process.exit(failed ? 1 : 0);
