import type { NextConfig } from "next";

// Old static-site URLs (Vercel cleanUrls served /case_study_aruna etc.) -> new routes.
// Kept permanent so links already shared on LinkedIn/WhatsApp keep working.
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
  case_study_nkiruuiux: "nkiru-uiux",
  case_study_nkiruventures: "nkiru-ventures",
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
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dvcuxyh99/**",
      },
    ],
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

  // Carried over from the old vercel.json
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
      {
        source: "/image/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
