export type Tool = {
  name: string;
  /** Iconify id. Multicolour sets (logos:, devicon:) ignore fg. */
  icon: string;
  /** Logo colour on the tile */
  fg: string;
  /** Tile base colour; the gloss is built on top of it */
  bg: string;
  blurb: string;
  tag: string;
  /** React Native shares React's atom, so it gets its own phone glyph */
  glyph?: "react-native";
};

/** The five tools caught in the web, in branch order. */
export const featured: Tool[] = [
  {
    name: "React",
    icon: "simple-icons:react",
    fg: "#61dafb",
    bg: "#10263a",
    blurb: "Most of my web work runs on this.",
    tag: "Frontend",
  },
  {
    name: "Next.js",
    icon: "simple-icons:nextdotjs",
    fg: "#ffffff",
    bg: "#151515",
    blurb: "Fast sites that rank well. This one included.",
    tag: "Frontend",
  },
  {
    name: "TypeScript",
    icon: "simple-icons:typescript",
    fg: "#ffffff",
    bg: "#3178c6",
    blurb: "Catches my mistakes before users ever see them.",
    tag: "Language",
  },
  {
    name: "React Native",
    icon: "simple-icons:react",
    fg: "#61dafb",
    bg: "#2a1a52",
    blurb: "One codebase for iPhone and Android apps.",
    tag: "Mobile",
    glyph: "react-native",
  },
  {
    name: "Figma",
    icon: "logos:figma",
    fg: "#ffffff",
    bg: "#1e1e1e",
    blurb: "Every project starts here before any code.",
    tag: "Design",
  },
];

/** Everything else from the CV, shown behind the "more" tile. */
export const more: Tool[] = [
  { name: "JavaScript", icon: "simple-icons:javascript", fg: "#f7df1e", bg: "#1c1c1c", blurb: "The language under everything I build.", tag: "Language" },
  { name: "HTML5", icon: "simple-icons:html5", fg: "#ffffff", bg: "#e34f26", blurb: "Clean structure that works for everyone.", tag: "Frontend" },
  { name: "CSS3", icon: "simple-icons:css3", fg: "#ffffff", bg: "#1572b6", blurb: "Layouts, motion and the small details.", tag: "Frontend" },
  { name: "Tailwind CSS", icon: "simple-icons:tailwindcss", fg: "#38bdf8", bg: "#0f172a", blurb: "How I style almost everything.", tag: "Styling" },
  { name: "Supabase", icon: "simple-icons:supabase", fg: "#3ecf8e", bg: "#1c1c1c", blurb: "Auth and a database without the setup pain.", tag: "Backend" },
  { name: "Firebase", icon: "simple-icons:firebase", fg: "#ffca28", bg: "#1f2937", blurb: "Auth, live data and hosting for apps.", tag: "Backend" },
  { name: "Git", icon: "simple-icons:git", fg: "#ffffff", bg: "#f05032", blurb: "Every change tracked. Nothing gets lost.", tag: "Workflow" },
  { name: "GitHub", icon: "simple-icons:github", fg: "#ffffff", bg: "#181717", blurb: "Where my code lives and gets reviewed.", tag: "Workflow" },
  { name: "VS Code", icon: "devicon:vscode", fg: "#ffffff", bg: "#1e1e1e", blurb: "My editor for everything.", tag: "Workflow" },
  { name: "Vercel", icon: "simple-icons:vercel", fg: "#ffffff", bg: "#000000", blurb: "Where my sites go live.", tag: "Workflow" },
  { name: "Jira", icon: "simple-icons:jira", fg: "#ffffff", bg: "#0052cc", blurb: "Sprints and tickets with my team.", tag: "Workflow" },
  { name: "MongoDB", icon: "simple-icons:mongodb", fg: "#47a248", bg: "#0b1f14", blurb: "For data that doesn't fit neat tables.", tag: "Database" },
  { name: "PostgreSQL", icon: "simple-icons:postgresql", fg: "#ffffff", bg: "#336791", blurb: "For data that needs real structure.", tag: "Database" },
  { name: "MySQL", icon: "simple-icons:mysql", fg: "#ffffff", bg: "#00758f", blurb: "Schemas and SQL for relational data.", tag: "Database" },
];
