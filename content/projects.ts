// Projects shown on /projects, in display order (ported from legacy/project.html).

export type ProjectFilter = "frontend" | "uiux" | "mobile";

export type Project = {
  title: string;
  /** Small label above the title, e.g. "Frontend / Real Estate" */
  label: string;
  /** Legacy used two strengths of the rose label colour */
  labelTone: 70 | 80;
  filter: ProjectFilter;
  image: string;
  alt: string;
  /** Where the image card goes: a case study route or /coming-soon */
  href: string;
  /** Tooltip (title attribute) on the image card */
  linkTitle: string;
  /** Arrow button: external live deployment, or an internal route */
  liveUrl: string;
};

export const projectFilters: { value: "all" | ProjectFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "frontend", label: "Frontend" },
  { value: "uiux", label: "UI/UX" },
  { value: "mobile", label: "Mobile App" },
];

export const projects: Project[] = [
  {
    title: "Julia Ibenacho Portfolio",
    label: "Frontend / Portfolio",
    labelTone: 70,
    filter: "frontend",
    image:
      "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793881919/Screenshot_2026-11-05_at_1.31.15_PM_nxq78i.png",
    alt: "Portfolio",
    href: "/projects/julia",
    linkTitle: "View Julia Ibenacho Case Study",
    liveUrl: "https://julia-phi-one.vercel.app/",
  },
  {
    title: "SocialLite",
    label: "Frontend / Social Media",
    labelTone: 70,
    filter: "frontend",
    image: "/image/sociallite.png",
    alt: "SocialLite",
    href: "/projects/social",
    linkTitle: "View SocialLite Case Study",
    liveUrl: "https://social-lite-tau.vercel.app/",
  },
  {
    title: "Remote Work",
    label: "Frontend / Job Platform",
    labelTone: 70,
    filter: "frontend",
    image: "/image/remote.png",
    alt: "Remote Work Platform",
    href: "/projects/remote",
    linkTitle: "View Remote Work Case Study",
    liveUrl: "https://remote-olive.vercel.app/",
  },
  {
    title: "Aruna Real Estate",
    label: "Frontend / Real Estate",
    labelTone: 70,
    filter: "frontend",
    image: "/image/aruna.png",
    alt: "Ace Real Estate",
    href: "/projects/aruna",
    linkTitle: "View Ace Real Estate Case Study",
    liveUrl: "https://acetekh.github.io/aruna-estate/",
  },
  {
    title: "Plugonjerseys",
    label: "Frontend / E-Commerce",
    labelTone: 70,
    filter: "frontend",
    image: "/image/plugonjerseys.png",
    alt: "Plug On Jerseys",
    href: "/projects/plug",
    linkTitle: "View Plugonjerseys Case Study",
    liveUrl: "https://www.plugonjerseys.com",
  },
  {
    title: "Financial authenticated management system",
    label: "Frontend / Auth",
    labelTone: 70,
    filter: "frontend",
    image: "/image/fams.png",
    alt: "auth",
    href: "/coming-soon",
    linkTitle: "View Finance Case Study",
    liveUrl: "https://fams-theta.vercel.app/",
  },
  {
    title: "DesignFlow",
    label: "Frontend / Interior Design",
    labelTone: 70,
    filter: "frontend",
    image: "/image/designflow.png",
    alt: "DesignFlow",
    href: "/coming-soon",
    linkTitle: "View DesignFlow Case Study",
    liveUrl: "https://designflow-chi.vercel.app/",
  },
  {
    title: "Crestone Living",
    label: "UIUX / Portfolio",
    labelTone: 80,
    filter: "uiux",
    image: "/image/living.png",
    alt: "Interior design",
    href: "/projects/crestone",
    linkTitle: "View Case Study",
    liveUrl: "https://acetekh.github.io/Living/",
  },
  {
    title: "Sustainable Living Guide app",
    label: "Mobile App / Flutter",
    labelTone: 80,
    filter: "mobile",
    image: "/image/guideapp.png",
    alt: "DartCross Mobile App",
    href: "/coming-soon",
    linkTitle: "View Case Study",
    liveUrl: "/coming-soon",
  },
  {
    title: "Authenticated Watch Hub",
    label: "Frontend / E-Commerce",
    labelTone: 80,
    filter: "frontend",
    image: "/image/awh.png",
    alt: "Course Registration System",
    href: "/projects/awh",
    linkTitle: "View Case Study",
    liveUrl: "https://acetekh.github.io/authentic_watch_hub/",
  },
  {
    title: "Ujobme",
    label: "UI/UX / Job platform",
    labelTone: 70,
    filter: "uiux",
    image: "/image/ujobme.png",
    alt: "Ujobme",
    href: "/projects/ujobme",
    linkTitle: "View Ujobme Case Study",
    liveUrl: "/coming-soon",
  },
  {
    title: "Sleek",
    label: "UI/UX / E-Commerce",
    labelTone: 80,
    filter: "uiux",
    image: "/image/sleek.png",
    alt: "ScentVault Mobile Companion",
    href: "/projects/sleek",
    linkTitle: "View Case Study",
    liveUrl: "/coming-soon",
  },
  {
    title: "Fashion Retail UI",
    label: "UI/UX / Fashion",
    labelTone: 80,
    filter: "uiux",
    image: "/image/fashion.png",
    alt: "Fashion Retail UI",
    href: "/projects/fashion",
    linkTitle: "View Case Study",
    liveUrl: "/coming-soon",
  },
  {
    title: "Ice cream Shop",
    label: "UI/UX / E-Commerce",
    labelTone: 80,
    filter: "uiux",
    image: "/image/icey.png",
    alt: "Ice cream Shop UI",
    href: "/projects/icecream",
    linkTitle: "View Case Study",
    liveUrl: "/coming-soon",
  },
  {
    title: "ChatP UI",
    label: "UI/UX / Chat App",
    labelTone: 80,
    filter: "uiux",
    image: "/image/chatp.png",
    alt: "PayFlow Dashboard UI",
    href: "/coming-soon",
    linkTitle: "View Case Study",
    liveUrl: "/coming-soon",
  },
  {
    title: "PMC",
    label: "Frontend / Healthcare",
    labelTone: 80,
    filter: "frontend",
    image: "/image/pmc.png",
    alt: "Personal Gadgets Site",
    href: "/projects/pmc",
    linkTitle: "View Case Study",
    liveUrl: "https://acetekh.github.io/pmc/",
  },
  {
    title: "Authentication Login UI",
    label: "UI/UX / Authentication",
    labelTone: 80,
    filter: "uiux",
    image: "/image/authentication.png",
    alt: "PayFlow Dashboard UI",
    href: "/coming-soon",
    linkTitle: "View Case Study",
    liveUrl: "/coming-soon",
  },
  {
    // Duplicate "Crestone Living" entry carried over from legacy as-is
    title: "Crestone Living",
    label: "Frontend / Interior decor",
    labelTone: 80,
    filter: "frontend",
    image: "/image/living.png",
    alt: "Personal Gadgets Site",
    href: "/coming-soon",
    linkTitle: "View Case Study",
    liveUrl: "https://acetekh.github.io/Living/",
  },
];
