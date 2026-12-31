import { getCaseStudy } from "@/content/case-studies";
import { projects } from "@/content/projects";

export type ClientStory = {
  slug: string;
  outcome: string;
  quote: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
};

// the outcome line has to be true, it's the first thing people read
const picks = [
  { slug: "julia", outcome: "Hired two days after launch" },
  { slug: "plug", outcome: "A store built around his vision" },
  { slug: "crestone", outcome: "Design studio and project management in one site" },
];

export const clientStories: ClientStory[] = picks.map(({ slug, outcome }) => {
  const study = getCaseStudy(slug);
  const project = projects.find((p) => p.href === `/projects/${slug}`);
  if (!study?.quote || !project) throw new Error(`Missing case study or quote for ${slug}`);
  return {
    slug,
    outcome,
    quote: study.quote.text.replace(/^"|"$/g, ""),
    name: study.quote.author,
    role: study.quote.role,
    image: project.image,
    imageAlt: project.alt,
  };
});
