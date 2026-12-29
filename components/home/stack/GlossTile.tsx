"use client";

import { useRef, type CSSProperties, type MouseEvent, type Ref } from "react";
import { Icon } from "@iconify/react";
import type { Tool } from "./stack-data";

export function ToolGlyph({ tool }: { tool: Tool }) {
  if (tool.glyph === "react-native") {
    return (
      <span className="relative inline-flex items-center justify-center w-[50%] aspect-square" style={{ color: tool.fg }}>
        <Icon icon="lucide:smartphone" className="absolute inset-0 w-full h-full" />
        <Icon icon={tool.icon} className="w-[40%] h-[40%] -mt-[8%]" />
      </span>
    );
  }
  return <Icon icon={tool.icon} className="w-[46%] h-[46%]" style={{ color: tool.fg }} />;
}

type Props = {
  tool: Tool;
  flipped: boolean;
  onFlip: () => void;
  className?: string;
  style?: CSSProperties;
  /** The square tile itself (not the label), used to measure web anchors */
  tileRef?: Ref<HTMLDivElement>;
  wrapRef?: Ref<HTMLDivElement>;
};

/** Glossy app-icon tile. Tap flips it; a "Tap to Flip" badge follows the cursor. */
export default function GlossTile({ tool, flipped, onFlip, className, style, tileRef, wrapRef }: Props) {
  const badgeRef = useRef<HTMLSpanElement>(null);

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + 12;
    const y = e.clientY - rect.top + 12;
    if (badgeRef.current) badgeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  const bg = { "--bg": tool.bg } as CSSProperties;

  return (
    <div
      ref={wrapRef}
      onMouseMove={onMouseMove}
      className={`group relative flex flex-col items-center ${className ?? ""}`}
      style={style}
    >
      <div ref={tileRef} className="perspective-1000 relative size-(--tile)">
        <button
          type="button"
          aria-pressed={flipped}
          aria-label={`${tool.name}: flip tile`}
          onClick={onFlip}
          data-hint-label="Tip"
          data-hint="Tap or click any tile to flip it over"
          className={`card-inner absolute inset-0 transform-style-3d transition-transform duration-700 cursor-pointer ${flipped ? "is-flipped" : ""}`}
        >
          <span className="gloss gloss-front" style={bg}>
            <span className="gloss-icon relative z-10 flex items-center justify-center w-full h-full">
              <ToolGlyph tool={tool} />
            </span>
          </span>
          <span className="gloss gloss-back rotate-y-180" style={bg}>
            <span className="relative z-10 text-left text-white text-[11px] leading-snug font-medium">{tool.blurb}</span>
            <span className="relative z-10 self-end text-[9px] font-mono uppercase tracking-wider text-white/70">
              {tool.tag}
            </span>
          </span>
        </button>
      </div>
      <span className="mt-3 text-xs font-medium text-neutral-700 whitespace-nowrap">{tool.name}</span>

      <span ref={badgeRef} className="floating-badge" aria-hidden>
        <span className="px-3 py-1.5 bg-neutral-900/90 border border-white/20 text-white text-[11px] font-medium rounded-full shadow-lg shadow-black/30 backdrop-blur-md flex items-center gap-1 whitespace-nowrap">
          Tap to Flip
        </span>
      </span>
    </div>
  );
}
