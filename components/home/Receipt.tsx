import Image from "next/image";
import { site } from "@/lib/site";

export type ReceiptData = {
  no: string;
  date: string;
  name: string;
  services: string[];
  note: string;
};

// bars come from the receipt number so every receipt is different
function bars(seed: string) {
  const out: { w: number; gap: number }[] = [];
  let h = 7;
  for (let i = 0; i < 30; i++) {
    h = (h * 31 + seed.charCodeAt(i % seed.length) + i) % 997;
    out.push({ w: 1 + (h % 3), gap: 1 + ((h >> 2) % 2) });
  }
  return out;
}

export default function Receipt({ data }: { data: ReceiptData }) {
  const note = data.note.length > 90 ? `${data.note.slice(0, 88).trimEnd()}...` : data.note;

  return (
    <div className="paper" role="status" aria-label="Message sent. Here is your receipt.">
      <div className="flex flex-col items-center gap-1.5 pb-2">
        <Image src={site.logo} alt="" width={24} height={23} />
        <span className="font-bold tracking-[0.2em]">{site.name}</span>
        <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Message received</span>
      </div>

      <div className="paper-rule" />
      <div className="paper-row">
        <span>No.</span>
        <span>{data.no}</span>
      </div>
      <div className="paper-row">
        <span>Date</span>
        <span>{data.date}</span>
      </div>
      <div className="paper-row">
        <span>From</span>
        <span className="truncate max-w-[60%] text-right">{data.name}</span>
      </div>

      <div className="paper-rule" />
      {data.services.map((s) => (
        <div key={s} className="paper-row">
          <span>{s}</span>
          <span>✓</span>
        </div>
      ))}

      <div className="paper-rule" />
      <p className="text-[10.5px] leading-relaxed text-neutral-600 italic">&ldquo;{note}&rdquo;</p>

      <div className="paper-rule" />
      <div className="paper-row font-bold">
        <span>Reply</span>
        <span>within a day</span>
      </div>

      <div className="flex justify-center items-end h-9 mt-3" aria-hidden>
        {bars(data.no).map((b, i) => (
          <span key={i} className="h-full bg-neutral-900" style={{ width: b.w, marginRight: b.gap }} />
        ))}
      </div>
      <p className="text-center text-[10px] text-neutral-500 mt-2 tracking-wider">Thanks for saying hi</p>
    </div>
  );
}
