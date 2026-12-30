import type { ComponentType, CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import {
  DatabaseDesignIcon,
  FrontendDevIcon,
  MobileIcon,
  PrototypingIcon,
  ResponsiveDesignIcon,
  UiUxDesignIcon,
} from "@/components/icons/PillIcons";

type Pill = {
  label: string;
  Art: ComponentType<{ size?: number; className?: string }>;
  rot: string;
  delay: string;
  align: "self-start" | "self-end";
};

const leftPills: Pill[] = [
  { label: "UI/UX Design", Art: UiUxDesignIcon, rot: "-6deg", delay: "0s", align: "self-start" },
  { label: "Responsive Design", Art: ResponsiveDesignIcon, rot: "4deg", delay: "3s", align: "self-end" },
  { label: "Database Design", Art: DatabaseDesignIcon, rot: "-4deg", delay: "2.4s", align: "self-start" },
];

const rightPills: Pill[] = [
  { label: "Frontend Dev", Art: FrontendDevIcon, rot: "6deg", delay: "0.6s", align: "self-end" },
  { label: "Mobile App", Art: MobileIcon, rot: "-3deg", delay: "1.8s", align: "self-end" },
  { label: "Figma Prototyping", Art: PrototypingIcon, rot: "3deg", delay: "1.2s", align: "self-start" },
];

// below lg the same pills sit in a row under the heading
const allPills = [...leftPills, ...rightPills];

const focusCards = [
  {
    Art: UiUxDesignIcon,
    title: "UI/UX & Interface Design",
    text: "Figma wireframes, interactive prototypes, and design systems built with clear structure and typography.",
  },
  {
    Art: FrontendDevIcon,
    title: "Frontend & Mobile Build",
    text: "Semantic web components, Tailwind CSS styling, and mobile apps built with React Native.",
  },
];

function FloatingPill({ pill }: { pill: Pill }) {
  return (
    <div
      className={`floating-pill flex items-center gap-2 bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-full pl-2.5 pr-4 py-2 shadow-xl ${pill.align}`}
      style={{ "--rot": pill.rot, transform: `rotate(${pill.rot})`, animationDelay: pill.delay } as CSSProperties}
    >
      <pill.Art size={28} className="shrink-0" />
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

        <div className="flex lg:hidden flex-wrap justify-center gap-2 mt-6 mb-2">
          {allPills.map((c) => (
            <span
              key={c.label}
              className="inline-flex items-center gap-1.5 bg-neutral-900/90 border border-white/10 rounded-full pl-1.5 pr-3 py-1.5"
            >
              <c.Art size={20} className="shrink-0" />
              <span className="text-white text-xs font-medium">{c.label}</span>
            </span>
          ))}
        </div>

        <p className="mt-6 text-neutral-400 text-base leading-relaxed sm:text-lg/7 max-w-3xl mx-auto pt-2">
          I&apos;m a <strong className="text-white font-medium">Frontend Developer &amp; UI/UX Designer</strong> who
          cares about how things look, feel, and function on screen. I build fast, responsive websites and mobile apps
          using modern web tools and React Native.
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
            <c.Art size={44} className="mb-5" />
            <h3 className="text-white font-bold text-xl mb-2">{c.title}</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
