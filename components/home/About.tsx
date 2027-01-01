import type { ComponentType, CSSProperties } from "react";
import AboutCard from "./AboutCard";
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
      <div className="flex lg:hidden flex-wrap justify-center gap-2 mb-8">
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

      <div className="relative max-w-[530px] mx-auto">
        <div className="hidden lg:flex flex-col justify-between absolute inset-y-14 -left-36 xl:-left-40 w-36 xl:w-44 pointer-events-none z-20">
          {leftPills.map((p) => (
            <FloatingPill key={p.label} pill={p} />
          ))}
        </div>
        <div className="hidden lg:flex flex-col justify-between absolute inset-y-14 -right-36 xl:-right-40 w-36 xl:w-44 pointer-events-none z-20">
          {rightPills.map((p) => (
            <FloatingPill key={p.label} pill={p} />
          ))}
        </div>

        <AboutCard />
      </div>
    </section>
  );
}
