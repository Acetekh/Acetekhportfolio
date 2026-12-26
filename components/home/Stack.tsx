import StackCard, { type Tech } from "./StackCard";

const stack: Tech[] = [
  {
    name: "Figma",
    icon: "logos:figma",
    level: "70%",
    tag: "UI / UX",
    blurb:
      "My primary platform for wireframing, UI layout design, component systems, and interactive prototyping before coding.",
  },
  {
    name: "Flutter",
    icon: "devicon:flutter",
    level: "70%",
    tag: "Mobile App",
    blurb:
      "Used to build cross-platform mobile apps with reactive state management, custom UI widgets, and smooth animations.",
  },
  {
    name: "Dart",
    icon: "logos:dart",
    level: "60%",
    tag: "Language",
    blurb: "Powers my Flutter mobile projects with strongly typed code, asynchronous data processing, and OOP logic.",
  },
  {
    name: "Tailwind",
    icon: "logos:tailwindcss-icon",
    level: "75%",
    tag: "Styling",
    blurb:
      "My go-to utility-first CSS framework for crafting pixel-perfect, highly responsive dark mode layouts at high speed.",
  },
  {
    name: "HTML5",
    icon: "logos:html-5",
    level: "100%",
    tag: "Core Web",
    blurb: "Writing accessible, semantic web structure that ensures solid SEO foundation and clean DOM layouts.",
  },
  {
    name: "CSS3",
    icon: "logos:css-3",
    level: "75%",
    tag: "Core Web",
    blurb: "Custom animations, modern CSS Grid/Flexbox, backdrop filters, and glassmorphism styling.",
  },
  {
    name: "MySQL",
    icon: "logos:mysql",
    level: "70%",
    tag: "Database",
    blurb: "Relational database management, table schema design, normalized structure, and relational queries.",
  },
  {
    name: "PostgreSQL",
    icon: "logos:postgresql",
    level: "65%",
    tag: "Database",
    blurb: "Advanced SQL operations, data integrity management, and reliable backend relational storage.",
  },
  {
    name: "MongoDB",
    icon: "logos:mongodb-icon",
    level: "70%",
    tag: "Database",
    blurb: "NoSQL document-based database storage for flexible, unstructured JSON-like data architectures.",
  },
  {
    name: "GitHub",
    icon: "simple-icons:github",
    iconClass: "text-white",
    level: "55%",
    tag: "Workflow",
    blurb: "Version control management, source code hosting, repository management, and deployment pipelines.",
  },
];

export default function Stack() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6 relative z-10">
      <div className="text-center mb-12">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">My Stack</span>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mt-2">
          The Stack Behind <span className="text-neutral-500">My Work</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
        {stack.map((tech, i) => (
          // Stagger capped at 8 steps so the last cards don't wait seconds (as in the legacy page)
          <StackCard key={tech.name} tech={tech} delay={(i % 8) * 90} />
        ))}
      </div>
    </section>
  );
}
