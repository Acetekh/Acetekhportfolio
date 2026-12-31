// Images are served from Cloudinary. The code still uses /image/name.png paths
// and these get turned into Cloudinary URLs with automatic format and quality.
export const CLOUD_NAME = "dvcuxyh99";
export const CLOUD_FOLDER = "acetekh";

const BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/`;

type Opts = { width?: number; quality?: number | "auto"; blur?: number };

function transforms({ width, quality = "auto", blur }: Opts) {
  return [
    "f_auto",
    `q_${quality}`,
    ...(width ? ["c_limit", `w_${width}`] : []),
    ...(blur ? [`e_blur:${blur}`] : []),
  ].join(",");
}

export function media(src: string, opts: Opts = {}): string {
  if (src.startsWith("/image/")) {
    const id = src.slice("/image/".length).replace(/\.[a-z0-9]+$/i, "");
    return `${BASE}${transforms(opts)}/${CLOUD_FOLDER}/${id}`;
  }
  // images that were already on Cloudinary
  if (src.startsWith(BASE) && !src.slice(BASE.length).startsWith("f_auto")) {
    return `${BASE}${transforms(opts)}/${src.slice(BASE.length)}`;
  }
  return src;
}
