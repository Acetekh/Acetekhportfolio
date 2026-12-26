"use client";

import { useEffect } from "react";

type Props = { open: boolean; onClose: () => void };

const steps = [
  {
    step: "01 / Design",
    tool: "Figma",
    title: "UI/UX & Wireframing",
    text: "Crafting responsive interface concepts and user experience flows before writing a single line of code.",
  },
  {
    step: "02 / Web",
    tool: "Tailwind / HTML",
    title: "Frontend Engineering",
    text: "Translating design frames into lightning-fast, fully responsive web interfaces with clean layouts.",
  },
  {
    step: "03 / Mobile",
    tool: "Flutter / Dart",
    title: "Cross-Platform Mobile Apps",
    text: "Building native-performance mobile applications linked directly to powerful application state and backends.",
  },
  {
    step: "04 / Data",
    tool: "SQL & NoSQL",
    title: "Database Architecture",
    text: "Structuring data persistence and schema relationships using MySQL, PostgreSQL, and MongoDB.",
  },
];

const metrics = [
  { value: "48 - 72 hrs", label: "Avg. Design-to-Prototype Turnaround" },
  { value: "100%", label: "Mobile Responsive & Optimized" },
  { value: "Zero Bloat", label: "Clean Code & Secure DB Schema" },
];

const bracket = "absolute w-2 h-2 border-neutral-400 group-hover:border-white transition-colors";

/** "How Work Gets Done" panel opened from the About card. */
export default function AboutOverlay({ open, onClose }: Props) {
  // Lock page scroll while open; the cleanup also runs when the route is hidden/unmounted.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="How Work Gets Done"
      inert={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 bg-neutral-950/80 backdrop-blur-xl z-50 flex items-center justify-center p-4 md:p-8 transition-all duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0a0a0a] border border-neutral-800/80 rounded-3xl p-6 md:p-10 shadow-2xl flex flex-col gap-8">
        {/* Header & Close Button */}
        <div className="flex justify-between items-center border-b border-neutral-800/60 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Engineering Workflow & Standards
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-1">How Work Gets Done</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Bio / Introduction */}
        <div className="text-neutral-300 text-sm md:text-base leading-relaxed">
          As a Frontend and Design Engineer, my process bridges raw creative layouts and robust system architecture.
          Every product moves systematically from initial concept to high-performance execution, built for speed and
          complete client satisfaction.
        </div>

        {/* Process Pipeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">{s.step}</span>
                <span className="px-2.5 py-1 rounded-lg bg-white/5 text-xs text-neutral-300 font-medium">{s.tool}</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">{s.title}</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Speed & Client Satisfaction */}
        <div className="border border-white/10 rounded-2xl p-6 bg-linear-to-br from-white/[0.03] to-transparent flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-tint animate-pulse" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-brand-tint">
              Speed Metrics & Client Commitments
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {metrics.map((m) => (
              <div key={m.value} className="p-3 bg-white/[0.02] rounded-xl border border-white/5">
                <span className="block text-lg font-bold text-white">{m.value}</span>
                <span className="text-[11px] text-neutral-400">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="border-t border-neutral-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-neutral-400">Built to exceed expectations, ship fast, and scale smoothly.</span>
          <button
            type="button"
            onClick={onClose}
            className="relative group px-6 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-white font-medium text-xs tracking-wider uppercase transition-all duration-300 hover:border-neutral-600 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className={`${bracket} top-0 left-0 border-t-2 border-l-2`} />
            <span className={`${bracket} top-0 right-0 border-t-2 border-r-2`} />
            <span className={`${bracket} bottom-0 left-0 border-b-2 border-l-2`} />
            <span className={`${bracket} bottom-0 right-0 border-b-2 border-r-2`} />
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
