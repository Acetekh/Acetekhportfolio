"use client";

import Image from "next/image";
import { site } from "@/lib/site";

export type ReceiptData = {
  no: string;
  date: string;
  name: string;
  services: string[];
  note: string;
};

/** Barcode bars made from the receipt number, so each receipt gets its own */
function bars(seed: string) {
  const out: { w: number; gap: number }[] = [];
  let h = 7;
  for (let i = 0; i < 34; i++) {
    h = (h * 31 + seed.charCodeAt(i % seed.length) + i) % 997;
    out.push({ w: 1 + (h % 3), gap: 1 + ((h >> 2) % 2) });
  }
  return out;
}

/** A little printer pops up and prints a receipt for the message that was just sent. */
export default function Receipt({ data, onReset }: { data: ReceiptData; onReset: () => void }) {
  const note = data.note.length > 90 ? `${data.note.slice(0, 88).trimEnd()}...` : data.note;

  return (
    <div className="receipt-scene" role="status" aria-label="Message sent. Here is your receipt.">
      <div className="printer" aria-hidden>
        <span className="printer-brand">{site.name}</span>
        <span className="printer-light" />
        <span className="printer-slot" />
      </div>

      <div className="paper-window">
        <div className="paper">
          <div className="flex flex-col items-center gap-1.5 pb-3">
            <Image src={site.logo} alt="" width={26} height={25} />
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
          {data.services.length ? (
            data.services.map((s) => (
              <div key={s} className="paper-row">
                <span>{s}</span>
                <span>✓</span>
              </div>
            ))
          ) : (
            <div className="paper-row">
              <span>Just saying hi</span>
              <span>✓</span>
            </div>
          )}

          <div className="paper-rule" />
          <p className="text-[11px] leading-relaxed text-neutral-600 italic">&ldquo;{note}&rdquo;</p>

          <div className="paper-rule" />
          <div className="paper-row font-bold">
            <span>Reply</span>
            <span>within a day</span>
          </div>

          <div className="flex justify-center items-end h-10 mt-4" aria-hidden>
            {bars(data.no).map((b, i) => (
              <span key={i} className="h-full bg-neutral-900" style={{ width: b.w, marginRight: b.gap }} />
            ))}
          </div>
          <p className="text-center text-[10px] text-neutral-500 mt-2 tracking-wider">Thanks for saying hi</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="receipt-again mx-auto mt-6 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors cursor-pointer"
      >
        Send another message
      </button>
    </div>
  );
}
