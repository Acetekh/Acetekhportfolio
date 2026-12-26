import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_icecream.html
const icecream: CaseStudy = {
  slug: "icecream",
  legacyFile: "case_study_icecream.html",
  seo: {
    title: "Icey Gourmet Gelato Ordering App Case Study | ACETEKH",
    description: "Mobile UI/UX case study for Icey: ordering flow, category filtering, portion sizing, and dark micro-navigation for artisan gelato."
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
      text: "Mobile Food Tech & Micro-Interactions",
      tone: "pink"
    },
    title: "Icey Gourmet Gelato & Dessert Ordering",
    intro: "Designing a tactile mobile ordering experience for artisanal gelato featuring instant category pills, customization, location detection, and streamlined checkout."
  },
  meta: [
    {
      label: "App Concept",
      value: "Icey Gelato"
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
    columns: 4,
    images: [
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339987/Ox_Ice_cream_buzpky.png",
        alt: "Icey Home Feed & Category Filters",
        width: 393,
        height: 884
      },
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791340134/icecasestudy2_gp17hz.png",
        alt: "Icey Daily Special Banner",
        width: 393,
        height: 884
      },
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339905/icecasestudy3_a3eru3.png",
        alt: "Oreo Gelato Flavor Selection",
        width: 393,
        height: 913
      },
      {
        src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339903/icecasestudy4_fdywox.png",
        alt: "Portion Sizing & Add to Cart",
        width: 393,
        height: 913
      }
    ]
  },
  tokens: {
    label: "00 / Design Tokens & Visual Architecture",
    heading: "Visual Language & Ordering Tokens",
    cardHeading: "xs",
    colors: {
      heading: "Color Palette",
      items: [
        {
          name: "Raspberry Rose",
          hex: "#D81B60",
          usage: "Primary CTAs, Cart Triggers & Radios",
          ring: "10"
        },
        {
          name: "Floating Dock Slate",
          hex: "#1E2022",
          usage: "Bottom Navigation Bar Container",
          ring: "20"
        },
        {
          name: "Clean Cream",
          hex: "#FAFAFA",
          usage: "Tactile Screen Canvas Background",
          ring: "10"
        }
      ]
    },
    typography: {
      heading: "Typography Scale",
      items: [
        {
          lead: "Product Headings:",
          text: "Inter Bold (18px - 22px)"
        },
        {
          lead: "Price & Delivery Badges:",
          text: "JetBrains Mono (12px)"
        },
        {
          lead: "Category Labels:",
          text: "Inter Medium (11px)"
        }
      ]
    },
    features: {
      heading: "Ergonomics",
      items: [
        {
          lead: "Bottom Nav:",
          text: "Dark Pill Bar with Home, Heart, Cart & Profile"
        },
        {
          lead: "Visual Category Filtering:",
          text: "Circular Dessert Icons"
        },
        {
          lead: "Portion Picker:",
          text: "Small, Medium, Large Thumbnail Cards"
        }
      ]
    }
  },
  beats: [
    {
      label: "01 / Discovery & Feed",
      heading: "High-Impact Visual Appetite Appeal",
      blocks: [
        {
          type: "p",
          text: "Food delivery apps often suffer from generic text-heavy lists that fail to invoke culinary desire. For artisanal gelato, texture, toppings, and scoop vibrance are primary purchase motivators."
        },
        {
          type: "p",
          text: "**Icey** solves this through card layouts featuring close-up photography, delivery time badges, toppings availability tags, and an instant category bar (`Double Oreo`, `Lotus Biscoff`, `Pistachio`, `Cookies & Cream`)."
        },
        {
          type: "grid",
          images: [
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339987/Ox_Ice_cream_buzpky.png",
              alt: "Icey Feed Screen",
              width: 393,
              height: 884
            },
            {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791340134/icecasestudy2_gp17hz.png",
              alt: "Icey Special Banner",
              width: 393,
              height: 884
            }
          ]
        }
      ]
    },
    {
      label: "02 / Customization",
      heading: "Granular Flavor & Topping Selection",
      blocks: [
        {
          type: "p",
          text: "Allowing customers to personalize their dessert options without cluttering the screen:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Popular Flavors List:",
              text: "Radio selection for Chunky Crushed Oreo, Mint Cookies & Cream, and Chocolate Oreo Fudge."
            },
            {
              lead: "Clear Pricing Indicators:",
              text: "Direct itemized pricing per customization option."
            }
          ]
        },
        {
          type: "narrow",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339905/icecasestudy3_a3eru3.png",
            alt: "Toppings Customization Screen",
            width: 393,
            height: 913
          }
        }
      ]
    },
    {
      label: "03 / Portioning & Cart",
      heading: "Tactile Sizing & Instant Cart Hand-Off",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Visual Tub Portioning:",
              text: "Circular thumbnail selectors for Small, Medium, and Large portions."
            },
            {
              lead: "High-Contrast Action CTA:",
              text: "Full-width Raspberry Rose (`#D81B60`) `Add to cart` button aligned directly within bottom thumb reach."
            }
          ]
        },
        {
          type: "narrow",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339903/icecasestudy4_fdywox.png",
            alt: "Portion Sizing and Add to Cart",
            width: 393,
            height: 913
          }
        }
      ]
    }
  ],
  next: {
    href: "/coming-soon",
    title: "AWear Mobile",
    image: {
      src: "/image/chatp.png",
      alt: "AWear Mobile preview"
    }
  }
};

export default icecream;
