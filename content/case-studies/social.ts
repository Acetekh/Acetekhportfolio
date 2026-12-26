import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_social.html
const social: CaseStudy = {
  slug: "social",
  legacyFile: "case_study_social.html",
  seo: {
    title: "SocialLite Social Growth Agency Landing Page Case Study",
    description: "A vibrant social growth and creative agency web application featuring interactive service architectures, campaign case studies, and proof carousels.",
    ogTitle: "ACETEKH SocialLite UI & Frontend Case Study",
    ogDescription: "High-impact creative agency frontend engineering and UI design case study."
  },
  look: {
    mainOffset: "md",
    heroSpacing: "8",
    metaCard: "shadow",
    mockupPad: "6",
    beatsSpacing: "loose",
    beatLabel: "brand",
    lightboxClose: "neutral"
  },
  backLabel: "Back to project",
  hero: {
    title: "SocialLite Modern Brand Growth & Content Engine",
    intro: "A high energy agency web application built with clean card architecture, interactive ROAS metrics showcases, and verified campaign proof systems designed to turn cold traffic into inbound retainers."
  },
  meta: [
    {
      label: "Project Type",
      value: "Personal / Concept Agency"
    },
    {
      label: "Role",
      value: "Frontend Dev"
    },
    {
      label: "Timeline",
      value: "2 days"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "cropped",
    image: {
      src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793883581/Screenshot_2026-11-05_at_1.59.07_PM_dn5xbx.png",
      alt: "SocialLite hero landing showcase"
    },
    crop: "690"
  },
  beats: [
    {
      label: "01 / Problem",
      heading: "The agency credibility gap",
      blocks: [
        {
          type: "p",
          text: "Most creative and social growth agency websites drown visitors in buzzwords without validating their execution. Brands and creators looking for paid acquisition, community growth, and high end content often encounter ambiguous service scopes and unproven return on ad spend (ROAS), creating heavy hesitation before book a call conversions."
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793883567/Screenshot_2026-11-05_at_1.58.20_PM_jihbam.png",
            alt: "Agency Services and Performance Metrics"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "02 / Approach & Solution",
      heading: "Dynamic proof & structured services",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Immersive Cloud Hero:",
              text: "Paired a vibrant daylight sky backdrop with an organic rounded pill navigation bar, live availability badges, and interactive multi-card social feeds."
            },
            {
              lead: "Interactive Service Architecture:",
              text: "Implemented a split screen service navigator (High End Content, Community Management, Data Driven Strategy, Paid Advertising) tied to live KPI cards highlighting targeted vs actual ROAS (4.2x) and direct CPA reductions."
            },
            {
              lead: "Multi-Niche Campaign Showcase:",
              text: "Engineered an asymmetric case study showcase tracking 45M+ total organic impressions across Aura Fashion, FinTech app launches, boutique cafe chains, and creator monetization programs."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793883564/Screenshot_2026-11-05_at_1.58.08_PM_gaj7ts.png",
            alt: "Featured Campaigns and Case Study Displays"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "03 / Result",
      heading: "Measurable impact & visual authority",
      blocks: [
        {
          type: "list",
          items: [
            {
              text: "Delivered a responsive design system featuring crisp card radii, high contrast typography, and fluid horizontal carousels that maintain 60fps performance on mobile."
            },
            {
              text: "Surrounded every major CTA with authentic social proof including 50,000 waitlist signups in 30 days, 200% creator brand expansion, and 45% spikes in hospitality foot traffic."
            },
            {
              text: "Engineered with lightweight Tailwind utility patterns and semantic HTML, ensuring zero layout shift and instantaneous load speeds across web and mobile viewports."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793883549/Screenshot_2026-11-05_at_1.57.52_PM_ckwu4p.png",
            alt: "Trust Carousel and Video Testimonials"
          },
          size: "classic"
        }
      ]
    }
  ],
  quote: {
    meta: [
      "Design Philosophy",
      "Self Directed Project"
    ],
    text: "\"Modern brands don't buy services; they buy momentum. An agency platform must feel as dynamic and culturally current as the content it promises to create.\"",
    author: "Philip Clement",
    role: "Lead Design Engineer"
  },
  next: {
    href: "/coming-soon",
    title: "Sustainable Living Guide App",
    image: {
      src: "/image/guideapp.png",
      alt: "Sustainable Living Guide App preview"
    }
  }
};

export default social;
