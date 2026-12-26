import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_fashion.html
const fashion: CaseStudy = {
  slug: "fashion",
  legacyFile: "case_study_fashion.html",
  seo: {
    title: "AWear Mobile Onboarding & Splash Experience Case Study | ACETEKH",
    description: "Mobile UI/UX case study for AWear: splash screens, progressive onboarding flow, and visual hierarchy for luxury fashion discovery.",
    ogTitle: "AWear Mobile Onboarding & Splash Screen Case Study | ACETEKH",
    ogImage: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy5_v4kkgy.png"
  },
  look: {
    mainOffset: "lg",
    heroSpacing: "6",
    metaCard: "flat",
    mockupPad: "4",
    beatsSpacing: "compact",
    beatLabel: "neutral",
    lightboxClose: "neutral"
  },
  backLabel: "Back to project",
  hero: {
    eyebrow: {
      text: "Mobile UI/UX & Onboarding Flow",
      tone: "neutral"
    },
    title: "AWear Everyday Elegance Mobile Onboarding",
    intro: "Designing a high-converting mobile splash screen and progressive onboarding carousel for a luxury streetwear & apparel platform."
  },
  meta: [
    {
      label: "App Concept",
      value: "AWear Mobile"
    },
    {
      label: "Role",
      value: "UI/UX Designer"
    },
    {
      label: "Platform",
      value: "iOS & Android"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "gallery",
    columns: 5,
    images: [
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791335797/splashscreen_kincgm.png",
        alt: "Splash Screen",
        width: 390,
        height: 844
      },
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791335790/style_nm6vny.png",
        alt: "Level Up Your Style",
        width: 390,
        height: 844
      },
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337408/awearcasestudy3_t8ujkb.png",
        alt: "Discover Trending Styles",
        width: 390,
        height: 844
      },
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791335777/looks_j6maa1.png",
        alt: "Timeless Looks and Edge",
        width: 390,
        height: 844
      },
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy5_v4kkgy.png",
        alt: "Build Your Wishlist",
        width: 390,
        height: 844
      }
    ]
  },
  tokens: {
    label: "00 / Design Tokens & Mobile Language",
    heading: "Mobile Visual Architecture",
    cardHeading: "xs",
    colors: {
      heading: "Color Palette",
      tone: "soft",
      items: [
        {
          name: "Slate Cyan",
          hex: "#2B384E",
          usage: "Action Triggers & Navigation Arrows",
          ring: "10"
        },
        {
          name: "Glass Charcoal",
          hex: "#121212",
          usage: "Frosted Bottom Sheets & Overlay Cards",
          alpha: 0.9,
          ring: "20"
        },
        {
          name: "Off-White Crisp",
          hex: "#FFFFFF",
          usage: "High-Contrast Micro-Typography",
          ring: "10"
        }
      ]
    },
    typography: {
      heading: "Typography Scale",
      tone: "soft",
      items: [
        {
          lead: "Headings:",
          text: "Inter Bold (20px - 24px)"
        },
        {
          lead: "Body Copy:",
          text: "Inter Medium / Regular (13px)"
        },
        {
          lead: "Action & Skip:",
          text: "Inter SemiBold (12px Uppercase)"
        }
      ]
    },
    features: {
      heading: "Touch & Ergonomics",
      items: [
        {
          lead: "Primary Action:",
          text: "48px Circular Floating Button (Right Thumb-Zone)"
        },
        {
          lead: "Pagination:",
          text: "Active Pill Indicators (3-Step Progress Tracker)"
        },
        {
          lead: "Safe Areas:",
          text: "Compliant with iOS Dynamic Island & Android status bars"
        }
      ]
    }
  },
  beats: [
    {
      label: "01 / Splash & Brand Hook",
      heading: "First Impression & Immediate Hook",
      blocks: [
        {
          type: "p",
          text: "Fashion mobile apps frequently drop users directly into busy product catalogs without setting an aspirational brand tone, leading to high initial drop-off rates."
        },
        {
          type: "p",
          text: "The initial **AWear Splash Screen** uses a full bleed editorial imagery approach combined with a clean glass-pill brand badge (`AWear Dress with pleasure`) to establish an exclusive editorial aesthetic immediately upon launch."
        },
        {
          type: "grid",
          images: [
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337408/awearcasestudy1_b5l4ji.png",
              alt: "AWear Splash Screen",
              width: 390,
              height: 844
            },
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337409/awearcasestudy2_irv4zp.png",
              alt: "Level Up Your Style Screen",
              width: 390,
              height: 844
            }
          ]
        }
      ]
    },
    {
      label: "02 / Progressive Journey",
      heading: "Guiding Discovery Frame by Frame",
      blocks: [
        {
          type: "p",
          text: "The onboarding sequence breaks down key app value propositions into digestible visual frames:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Discover Trending Styles:",
              text: "Introducing seasonal wardrobe curation and trend intelligence."
            },
            {
              lead: "Timeless Looks & Edge:",
              text: "Highlighting capsule wardrobe building for versatile everyday wear."
            }
          ]
        },
        {
          type: "grid",
          images: [
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337408/awearcasestudy3_t8ujkb.png",
              alt: "Discover Trending Styles",
              width: 390,
              height: 844
            },
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy4_toyqbj.png",
              alt: "Timeless Looks and Edge",
              width: 390,
              height: 844
            }
          ]
        }
      ]
    },
    {
      label: "03 / Ergonomics & Wishlist",
      heading: "Thumb-Zone Accessibility & Hand-Off",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Frosted Glass Bottom Sheets:",
              text: "Placing copy and progress controls within a subtle backdrop blur overlay ensures WCAG AAA text legibility regardless of underlying photo brightness."
            },
            {
              lead: "Build Your Wishlist (Screen 5):",
              text: "Concluding the flow by inviting users to curate favorites and save lookbooks before entering the main feed."
            }
          ]
        },
        {
          type: "grid",
          images: [
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy5_v4kkgy.png",
              alt: "Build Your Wishlist",
              width: 390,
              height: 844
            },
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy5_v4kkgy.png",
              alt: "Build Your Wishlist",
              width: 390,
              height: 844
            }
          ]
        }
      ]
    }
  ],
  next: {
    href: "/projects/ujobme",
    title: "UJobMe Career Portal",
    image: {
      src: "/image/ujobme.png",
      alt: "UJobMe Portal preview"
    }
  }
};

export default fashion;
