import type { NextConfig } from "next";
import { caseStudySlugs } from "./content/case-studies";

// old site URLs, so links people already shared still work
const caseStudyRedirects: Record<string, string> = {
  case_study_ace: "ace",
  case_study_aruna: "aruna",
  case_study_authentication: "authentication",
  case_study_awh: "awh",
  case_study_crestone: "crestone",
  case_study_designflow: "designflow",
  case_study_fams: "fams",
  case_study_fashion: "fashion",
  case_study_icecream: "icecream",
  // case_study_nkiruuiux: "nkiru-uiux",
  // case_study_nkiruventures: "nkiru-ventures",
  case_study_plug: "plug",
  case_study_pmc: "pmc",
  case_study_remote: "remote",
  case_study_sleek: "sleek",
  case_study_social: "social",
  case_study_ujobme: "ujobme",
  flutter_casestudy_guideapp: "guideapp",
  ux_caseStudy_crestone: "crestone-ux",
  julia: "julia",
};

const pageRedirects: Record<string, string> = {
  index: "/",
  project: "/projects",
  coming_soon: "/coming-soon",
  contact: "/home#contact",
  case_study_finance: "/projects",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dvcuxyh99/**",
      },
    ],
  },

  // Case study pages stream, so a missing one would still answer 200.
  // Anything that isn't a real slug goes to a path with no route, which is a proper 404.
  async rewrites() {
    const known = caseStudySlugs.join("|");
    return {
      beforeFiles: [{ source: `/projects/:slug((?!(?:${known})$)[^/]+)`, destination: "/no-such-page" }],
      afterFiles: [],
      fallback: [],
    };
  },

  async redirects() {
    const toCaseStudy = Object.entries(caseStudyRedirects).flatMap(([old, slug]) => [
      { source: `/${old}`, destination: `/projects/${slug}`, permanent: true },
      { source: `/${old}.html`, destination: `/projects/${slug}`, permanent: true },
    ]);
    const toPage = Object.entries(pageRedirects).flatMap(([old, dest]) => [
      ...(old === "index" ? [] : [{ source: `/${old}`, destination: dest, permanent: true }]),
      { source: `/${old}.html`, destination: dest, permanent: true },
    ]);
    return [
      ...toCaseStudy,
      ...toPage,
      { source: "/home.html", destination: "/home", permanent: true },
      { source: "/success.html", destination: "/success", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
