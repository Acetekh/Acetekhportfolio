import type { CaseStudy } from "./types";
import ace from "./ace";
import aruna from "./aruna";
import authentication from "./authentication";
import awh from "./awh";
import crestone from "./crestone";
import designflow from "./designflow";
import fams from "./fams";
import fashion from "./fashion";
import icecream from "./icecream";
// nkiru is hidden until the images are ready
// import nkiruUiux from "./nkiru-uiux";
// import nkiruVentures from "./nkiru-ventures";
import plug from "./plug";
import pmc from "./pmc";
import remote from "./remote";
import sleek from "./sleek";
import social from "./social";
import ujobme from "./ujobme";
import guideapp from "./guideapp";
import crestoneUx from "./crestone-ux";
import julia from "./julia";

export type { CaseStudy } from "./types";

const caseStudies: Record<string, CaseStudy> = {
  "ace": ace,
  "aruna": aruna,
  "authentication": authentication,
  "awh": awh,
  "crestone": crestone,
  "designflow": designflow,
  "fams": fams,
  "fashion": fashion,
  "icecream": icecream,
  // "nkiru-uiux": nkiruUiux,
  // "nkiru-ventures": nkiruVentures,
  "plug": plug,
  "pmc": pmc,
  "remote": remote,
  "sleek": sleek,
  "social": social,
  "ujobme": ujobme,
  "guideapp": guideapp,
  "crestone-ux": crestoneUx,
  "julia": julia,
};

export const caseStudySlugs = Object.keys(caseStudies);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return Object.hasOwn(caseStudies, slug) ? caseStudies[slug] : undefined;
}
