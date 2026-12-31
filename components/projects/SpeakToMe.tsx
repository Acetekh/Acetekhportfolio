"use client";

import { useEffect, useRef, useState } from "react";
import { useStepAside } from "@/lib/use-step-aside";
import { Icon } from "@iconify/react";
import { site, socials } from "@/lib/site";

const whatsapp = socials.find((s) => s.label === "WhatsApp")!.href;

export default function SpeakToMe() {
  const [open, setOpen] = useState(false);
  const away = useStepAside();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [open]);

  return (
    <div
      className={`fixed bottom-[calc(150px+env(safe-area-inset-bottom))] sm:bottom-[calc(116px+env(safe-area-inset-bottom))] right-4 sm:right-6 z-50 transition-[opacity,translate] duration-300 ${
        away ? "opacity-0 translate-y-6 pointer-events-none" : ""
      }`}
    >
      <div
        ref={ref}
        onClick={(e) => {
          // let the links work without closing it
          if ((e.target as Element).closest("a")) return;
          setOpen((o) => !o);
        }}
        className="group flex items-center gap-3 px-5 py-3 bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-full shadow-2xl transition-all duration-300 cursor-pointer select-none"
      >
        <span className="w-2 h-2 rounded-full bg-brand-tint animate-pulse" />
        <span className="text-xs font-mono uppercase tracking-wider text-white font-medium">Speak to me</span>

        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out flex items-center gap-2 border-l ${
            open
              ? "max-w-[200px] pl-2 border-white/10"
              : "max-w-0 pl-0 border-white/0 group-hover:max-w-xs group-hover:pl-2 group-hover:border-white/10"
          }`}
        >
          <a
            href={`mailto:${site.email}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Send an Email"
            aria-label="Send an Email"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors flex-shrink-0"
          >
            <Icon icon="lucide:mail" className="text-sm" />
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            title="Book a Call / Contact"
            aria-label="Book a Call / Contact"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors flex-shrink-0"
          >
            <Icon icon="lucide:calendar" className="text-sm" />
          </a>
        </div>
      </div>
    </div>
  );
}
