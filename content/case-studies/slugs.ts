// Kept on its own so proxy.ts can check slugs without loading every case study
export const caseStudySlugs = [
  "aruna",
  "awh",
  "crestone",
  "fashion",
  "icecream",
  "plug",
  "pmc",
  "remote",
  "sleek",
  "social",
  "ujobme",
  "julia",
  // hidden for now
  // "ace",
  // "authentication",
  // "designflow",
  // "fams",
  // "guideapp",
  // "crestone-ux",
  // "nkiru-uiux",
  // "nkiru-ventures",
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];
