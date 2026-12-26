"use client";

import { useRef, useState, type MouseEvent } from "react";
import { Icon } from "@iconify/react";
import Reveal from "@/components/Reveal";

export type Tech = {
  name: string;
  icon: string;
  iconClass?: string;
  level: string;
  blurb: string;
  tag: string;
};

/** Flip card: click/tap toggles the back; a "Tap to Flip" badge follows the cursor. */
export default function StackCard({ tech, delay }: { tech: Tech; delay: number }) {
  const [flipped, setFlipped] = useState(false);
  const badgeRef = useRef<HTMLDivElement>(null);

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    // Offset (+12px, +12px) so it sits near the pointer without covering it
    const x = e.clientX - rect.left + 12;
    const y = e.clientY - rect.top + 12;
    if (badgeRef.current) badgeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  return (
    <Reveal
      delay={delay}
      onMouseMove={onMouseMove}
      className="group h-60 perspective-1000 relative overflow-hidden rounded-2xl"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${tech.name}: flip card`}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        data-hint-label="Tip"
        data-hint="Tap or click any card to flip it over"
        className={`card-inner relative w-full h-full duration-700 transform-style-3d cursor-pointer ${flipped ? "is-flipped" : ""}`}
      >
        {/* Front */}
        <div className="absolute inset-0 w-full h-full bg-[#0f0f11] border border-white/10 hover:border-neutral-500 rounded-2xl flex flex-col items-center justify-center p-6 backface-hidden transition-all">
          <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-white/5 flex items-center justify-center mb-3">
            <Icon icon={tech.icon} className={`text-3xl ${tech.iconClass ?? ""}`} />
          </div>
          <span className="text-white font-semibold text-base mb-2">{tech.name}</span>
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-neutral-400">
            {tech.level}
          </span>
        </div>

        {/* Back */}
        <div className="absolute inset-0 w-full h-full bg-[#141417] border border-white/10 hover:border-neutral-500 rounded-2xl p-5 flex flex-col justify-between rotate-y-180 backface-hidden">
          <p className="text-neutral-300 text-xs leading-relaxed">{tech.blurb}</p>
          <div className="text-right">
            <span className="text-[10px] font-mono text-brand-tint uppercase tracking-wider">{tech.tag}</span>
          </div>
        </div>
      </div>

      {/* Cursor-following badge */}
      <div ref={badgeRef} className="floating-badge" aria-hidden>
        <span className="px-3 py-1.5 bg-neutral-900/90 border border-white/20 text-white text-[11px] font-medium rounded-full shadow-lg shadow-black/50 backdrop-blur-md flex items-center gap-1 whitespace-nowrap">
          Tap to Flip
        </span>
      </div>
    </Reveal>
  );
}
