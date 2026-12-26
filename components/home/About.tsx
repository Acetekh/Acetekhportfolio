import type { CSSProperties } from "react";
import { Icon } from "@iconify/react";
import Reveal from "@/components/Reveal";

type Pill = {
  label: string;
  icon: string;
  chip: string; // icon circle classes
  rot: string;
  delay: string;
  align: "self-start" | "self-end";
};

const leftPills: Pill[] = [
  {
    label: "UI/UX Design",
    icon: "lucide:layout-template",
    chip: "bg-brand/60 border-brand-tint/30 text-brand-tint",
    rot: "-6deg",
    delay: "0s",
    align: "self-start",
  },
  {
    label: "Responsive Design",
    icon: "lucide:smartphone",
    chip: "bg-yellow-500/20 border-yellow-400/30 text-yellow-400",
    rot: "4deg",
    delay: "3s",
    align: "self-end",
  },
  {
    label: "Database Design",
    icon: "lucide:database",
    chip: "bg-pink-500/20 border-pink-400/30 text-pink-400",
    rot: "-4deg",
    delay: "2.4s",
    align: "self-start",
  },
];

const rightPills: Pill[] = [
  {
    label: "Frontend Dev",
    icon: "lucide:code-2",
    chip: "bg-amber-500/20 border-amber-400/30 text-amber-400",
    rot: "6deg",
    delay: "0.6s",
    align: "self-end",
  },
  {
    label: "Flutter & Dart",
    icon: "devicon:flutter",
    chip: "bg-sky-500/20 border-sky-400/30 text-sky-400",
    rot: "-3deg",
    delay: "1.8s",
    align: "self-end",
  },
  {
    label: "Figma Prototyping",
    icon: "logos:figma",
    chip: "bg-emerald-500/20 border-emerald-400/30 text-emerald-400",
    rot: "3deg",
    delay: "1.2s",
    align: "self-start",
  },
];

// Mobile fallback chip row (shown below lg). Same order and icons as the legacy page.
const mobileChips = [
  { label: "UI/UX Design", icon: "lucide:layout-template", chip: "bg-brand/60 text-brand-tint", size: "text-xs" },
  { label: "Frontend Dev", icon: "lucide:code-2", chip: "bg-amber-500/20 text-amber-400", size: "text-xs" },
  { label: "Mobile App", icon: "lucide:smartphone", chip: "bg-emerald-500/20 text-emerald-400", size: "text-xs" },
  { label: "Flutter & Dart", icon: "devicon:flutter", chip: "bg-sky-500/20 text-sky-400", size: "text-base" },
  { label: "Database Design", icon: "lucide:database", chip: "bg-pink-500/20 text-pink-400", size: "text-xs" },
  { label: "SQL & MongoDB", icon: "lucide:server", chip: "bg-yellow-500/20 text-yellow-400", size: "text-xs" },
];

const focusCards = [
  {
    icon: "lucide:layout-template",
    title: "UI/UX & Interface Design",
    text: "Figma wireframes, interactive prototypes, and design systems built with clear structure and typography.",
  },
  {
    icon: "lucide:code-2",
    title: "Frontend & Mobile Build",
    text: "Semantic web components, Tailwind CSS styling, and cross-platform apps built with Flutter & Dart.",
  },
];

function FloatingPill({ pill }: { pill: Pill }) {
  return (
    <div
      className={`floating-pill flex items-center gap-2 bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-full pl-2 pr-3 py-2 shadow-xl ${pill.align}`}
      style={{ "--rot": pill.rot, transform: `rotate(${pill.rot})`, animationDelay: pill.delay } as CSSProperties}
    >
      <span className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 ${pill.chip}`}>
        <Icon icon={pill.icon} className="text-base" />
      </span>
      <span className="text-white text-sm font-medium whitespace-nowrap">{pill.label}</span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">About Me</span>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-2">
          Crafting Digital <span className="text-neutral-500">Experiences</span>
        </h2>
      </div>

      <div className="relative max-w-4xl mx-auto text-center mb-14">
        {/* Desktop floating pills (hidden below lg) */}
        <div className="hidden lg:flex flex-col justify-between absolute inset-y-2 -left-36 xl:-left-40 w-36 xl:w-44 pointer-events-none z-20">
          {leftPills.map((p) => (
            <FloatingPill key={p.label} pill={p} />
          ))}
        </div>
        <div className="hidden lg:flex flex-col justify-between absolute inset-y-2 -right-36 xl:-right-40 w-36 xl:w-44 pointer-events-none z-20">
          {rightPills.map((p) => (
            <FloatingPill key={p.label} pill={p} />
          ))}
        </div>

        {/* Mobile fallback chips */}
        <div className="flex lg:hidden flex-wrap justify-center gap-2 mt-6 mb-2">
          {mobileChips.map((c) => (
            <span
              key={c.label}
              className="inline-flex items-center gap-1.5 bg-neutral-900/90 border border-white/10 rounded-full pl-1.5 pr-3 py-1.5"
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center ${c.chip}`}>
                <Icon icon={c.icon} className={c.size} />
              </span>
              <span className="text-white text-xs font-medium">{c.label}</span>
            </span>
          ))}
        </div>

        <p className="mt-6 text-neutral-400 text-base leading-relaxed sm:text-lg/7 max-w-3xl mx-auto pt-2">
          I&apos;m a <strong className="text-white font-medium">Frontend Developer &amp; UI/UX Designer</strong> who
          cares about how things look, feel, and function on screen. I build fast, responsive websites and mobile apps
          using modern web tools and Flutter.
        </p>
        <p className="mt-6 text-neutral-400 text-sm leading-relaxed sm:text-base/6 max-w-2xl mx-auto">
          From drafting wireframes in Figma to writing crisp frontend code and structuring databases, I bring projects
          from initial idea to production without cutting corners.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {focusCards.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 90}
            className="p-8 bg-[#0f0f11] border border-white/10 hover:border-neutral-500 rounded-2xl transition-all duration-300 text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-brand/40 border border-brand-tint/20 flex items-center justify-center text-brand-tint mb-5">
              <Icon icon={c.icon} className="text-2xl" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">{c.title}</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
