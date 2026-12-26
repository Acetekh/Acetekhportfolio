import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_sleek.html
const sleek: CaseStudy = {
  slug: "sleek",
  legacyFile: "case_study_sleek.html",
  seo: {
    title: "SLEEK Luxury Fragrance Platform Case Study | ACETEKH",
    description: "A luxury unisex perfume e-commerce web concept designed for high longevity, sillage storytelling, and interactive olfactory navigation.",
    ogTitle: "SLEEK Luxury Perfume E-Commerce Case Study by ACETEKH",
    ogImage: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791333711/casestudy2_pljlg6.png"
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
      text: "Personal Concept & E-Commerce Case Study",
      tone: "mulberry"
    },
    title: "SLEEK The Art of Being Unforgettable",
    intro: "A high end unisex luxury fragrance e-commerce experience structured around olfactory storytelling, scent pyramids, note layering, and tactile dark-mode aesthetics."
  },
  meta: [
    {
      label: "Concept",
      value: "Luxury Fragrance"
    },
    {
      label: "Role",
      value: "UI/UX Designer"
    },
    {
      label: "Stack",
      value: "Figma"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "banner",
    image: {
      src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791333720/sleekcasestudy1_qyblye.png",
      alt: "SLEEK Hero Banner Interface"
    },
    height: "lg",
    objectTop: true
  },
  tokens: {
    label: "00 / Design Tokens & Olfactory Identity",
    heading: "Visual & Scent Language",
    cardHeading: "xs",
    colors: {
      heading: "Color Palette",
      items: [
        {
          name: "Midnight Mulberry",
          hex: "#8E5A82",
          usage: "Accent Pills, Badges & Secondary CTAs",
          ring: "10"
        },
        {
          name: "Deep Obsidian",
          hex: "#070707",
          usage: "Midnight Dark Canvas & Contrast",
          ring: "20"
        },
        {
          name: "Silken Cream",
          hex: "#F9F9FB",
          usage: "Product Detail Containers & Cards",
          ring: "10"
        }
      ]
    },
    typography: {
      heading: "Typography Hierarchy",
      items: [
        {
          lead: "Brand & Display:",
          text: "Cinzel (Serif Elegance)"
        },
        {
          lead: "Body Copy:",
          text: "Inter Regular (15px / 1.6 Line Height)"
        },
        {
          lead: "Technical Notes:",
          text: "JetBrains Mono (Specs & Pricing)"
        }
      ]
    },
    features: {
      heading: "UX Features",
      items: [
        {
          lead: "Note Pyramid Breakdown:",
          text: "Top, Heart, Base Tags"
        },
        {
          lead: "Trust Signals:",
          text: "Fast Delivery, Secure Payment, Tracking"
        },
        {
          lead: "Scent Profiles:",
          text: "Floral, Woody Oud, Citrus, Night"
        }
      ]
    }
  },
  beats: [
    {
      label: "01 / Problem & Narrative",
      heading: "Communicating Scent Digitally",
      blocks: [
        {
          type: "p",
          text: "Online perfume shopping faces a fundamental barrier: buyers cannot smell the product before purchase. Traditional platforms rely on generic descriptions that fail to convey maceration quality, projection strength, or sillage longevity."
        },
        {
          type: "p",
          text: "The challenge was to design a digital storefront where **evocative brand storytelling, ingredient transparency, and visual richness** recreate the sensory prestige of luxury perfume boutiques."
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791333711/casestudy2_pljlg6.png",
            alt: "SLEEK Brand Story Section"
          },
          size: "showcase"
        }
      ]
    },
    {
      label: "02 / Approach & Details",
      heading: "Interactive Scent Pyramids",
      blocks: [
        {
          type: "p",
          text: "To give buyers complete clarity on scent behavior across dry-down phases, the product page breaks down the note pyramid into clean, color-coded pills:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Top Notes:",
              text: "Highlighting initial opening accords (e.g., Bergamot, Pink Pepper)."
            },
            {
              lead: "Heart Notes:",
              text: "Mapping the core floral/spicy identity during wear (e.g., Black Rose, Sambac Jasmine)."
            },
            {
              lead: "Base Notes:",
              text: "Showcasing deep lingering sillage ingredients (e.g., Aged Oud, Golden Amber, Soft Musk)."
            },
            {
              lead: "Sizing & Cart Integration:",
              text: "One-tap volume selections (50ml / 100ml) with direct feedback animations."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791333711/sleekcasestudy4_siszj7.png",
            alt: "Note Pyramid Product Details Page"
          },
          size: "showcase"
        }
      ]
    },
    {
      label: "03 / Result & Taxonomy",
      heading: "Structured Fragrance Taxonomy",
      blocks: [
        {
          type: "p",
          text: "Organized fragrance collections into mood-based and family-driven grid layouts to streamline discovery for both connoisseurs and casual buyers:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Olfactory Categories:",
              text: "Modular cards for Floral, Woody Oud, Fresh Citrus, and Nocturnal Night scents."
            },
            {
              lead: "Frictionless Experience:",
              text: "Clean light-mode contrast card containers paired with dark hero section transitions."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791333710/sleekcasestudy3_xkljkc.png",
            alt: "Fragrance Families Category Grid"
          },
          size: "showcase"
        }
      ]
    }
  ],
  next: {
    href: "/coming-soon",
    title: "Authenticated Watch Hub",
    image: {
      src: "/image/authentication.png",
      alt: "PlugOnJerseys preview"
    }
  }
};

export default sleek;
