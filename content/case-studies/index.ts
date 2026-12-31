import type { CaseStudy, NextProjectLink } from "./types";
import { projects } from "../projects";
import { caseStudySlugs, type CaseStudySlug } from "./slugs";
import aruna from "./aruna";
import awh from "./awh";
import crestone from "./crestone";
import fashion from "./fashion";
import icecream from "./icecream";
import plug from "./plug";
import pmc from "./pmc";
import remote from "./remote";
import sleek from "./sleek";
import social from "./social";
import ujobme from "./ujobme";
import julia from "./julia";

// hidden until they have real content and images
// import ace from "./ace";
// import authentication from "./authentication";
// import designflow from "./designflow";
// import fams from "./fams";
// import nkiruUiux from "./nkiru-uiux";
// import nkiruVentures from "./nkiru-ventures";
// import guideapp from "./guideapp";
// import crestoneUx from "./crestone-ux";

export type { CaseStudy, NextProjectLink } from "./types";

const caseStudies = {
  "aruna": aruna,
  "awh": awh,
  "crestone": crestone,
  "fashion": fashion,
  "icecream": icecream,
  "plug": plug,
  "pmc": pmc,
  "remote": remote,
  "sleek": sleek,
  "social": social,
  "ujobme": ujobme,
  "julia": julia,
  // hidden for now
  // "ace": ace,
  // "authentication": authentication,
  // "designflow": designflow,
  // "fams": fams,
  // "nkiru-uiux": nkiruUiux,
  // "nkiru-ventures": nkiruVentures,
  // "guideapp": guideapp,
  // "crestone-ux": crestoneUx,
} satisfies Record<CaseStudySlug, CaseStudy>;

export { caseStudySlugs };

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return Object.hasOwn(caseStudies, slug) ? caseStudies[slug as CaseStudySlug] : undefined;
}

// the next case study in the order they appear on /projects, looping back to the first
export function nextCaseStudy(slug: string): NextProjectLink {
  const linked = projects.filter((p) => getCaseStudy(p.href.replace("/projects/", "")));
  const i = linked.findIndex((p) => p.href === `/projects/${slug}`);
  const next = linked[(i + 1) % linked.length];
  return { href: next.href, title: next.title, image: { src: next.image, alt: next.alt } };
}
