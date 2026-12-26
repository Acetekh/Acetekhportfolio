import { Icon } from "@iconify/react";

const stack = [
  { tech: "HTML5", icon: "logos:html-5", desc: "Semantic structure, accessibility, and SEO markup" },
  { tech: "CSS3", icon: "logos:css-3", desc: "Modern layouts, animations, and Tailwind styling" },
  { tech: "JavaScript", icon: "logos:javascript", desc: "Dynamic UI interactions and DOM manipulations" },
  { tech: "React", icon: "logos:react", desc: "Component driven frontend interfaces" },
  { tech: "Dart", icon: "logos:dart", desc: "Object oriented programming for cross-platform apps" },
  { tech: "Flutter", icon: "devicon:flutter", desc: "Mobile & web application development" },
  { tech: "UI/UX (Figma)", icon: "logos:figma", desc: "Interface design, wireframing, and component systems" },
  { tech: "MongoDB", icon: "logos:mongodb-icon", desc: "NoSQL document database management" },
  { tech: "MySQL", icon: "logos:mysql", desc: "Relational database schema and SQL queries" },
  { tech: "PostgreSQL", icon: "logos:postgresql", desc: "Advanced relational database design" },
  { tech: "Python", icon: "logos:python", desc: "Data processing, scripting, and backend logic" },
];

function BadgeSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex gap-3" aria-hidden={hidden || undefined}>
      {stack.map((s) => (
        <div key={s.tech} className="icon-badge" data-hint-label={s.tech} data-hint={s.desc}>
          <Icon icon={s.icon} className="text-xl md:text-2xl" />
        </div>
      ))}
    </div>
  );
}

/** Infinite right-scrolling badge strip (two identical sets, translated -50% → 0). */
export default function TechMarquee() {
  return (
    <>
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-linear-to-r from-[#0d0d0d] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-linear-to-l from-[#0d0d0d] to-transparent z-10 pointer-events-none" />
      <div className="marquee-track flex gap-3 w-max">
        <BadgeSet />
        <BadgeSet hidden />
      </div>
    </>
  );
}
