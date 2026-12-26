import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_nkiruuiux.html
const nkiruUiux: CaseStudy = {
  slug: "nkiru-uiux",
  legacyFile: "case_study_nkiruuiux.html",
  seo: {
    title: "Nkiru Ventures — EV Infrastructure Platform Case Study | ACETEKH",
    description: "UI/UX Case study for Nkiru Ventures EV charging infrastructure planning platform by Philip Clement.",
    ogTitle: "Nkiru Ventures — EV Infrastructure Planning Platform Case Study by ACETEKH",
    ogDescription: "Explore the UI/UX design process and visual system for Nkiru Ventures EV Infrastructure Platform.",
    ogImage: "/Screenshot 2026-10-07 at 6.49.12 PM.jpg"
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
      text: "Client Project & Commercial Platform UI/UX",
      tone: "blue"
    },
    title: "Nkiru Ventures EV Infrastructure Platform",
    intro: "End-to-end UI/UX design system and desktop interface layout for a Utah-based commercial EV charging infrastructure planning firm.",
    serif: true
  },
  meta: [
    {
      label: "Client",
      value: "Nkiru Ventures"
    },
    {
      label: "Role",
      value: "UI/UX Designer"
    },
    {
      label: "Duration",
      value: "2 weeks"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "banner",
    image: {
      src: "/Screenshot 2026-10-07 at 6.49.12 PM.jpg",
      alt: "Nkiru Ventures Hero Desktop View"
    },
    height: "lg",
    objectTop: true
  },
  tokens: {
    label: "00 / Design Tokens & Brand System",
    heading: "Design Tokens & Visual Language",
    cardHeading: "xs",
    colors: {
      heading: "Color Palette",
      items: [
        {
          name: "Electric Blue",
          hex: "#0066FF",
          usage: "Primary Brand CTAs & Active Indicators",
          ring: "10"
        },
        {
          name: "Infrastructure Dark",
          hex: "#0B0F17",
          usage: "Dark Mode Canvas & Section Contrast",
          ring: "20"
        },
        {
          name: "Slate White",
          hex: "#F8FAFC",
          usage: "Light Mode Background & Content Cards",
          ring: "10"
        }
      ]
    },
    typography: {
      heading: "Typography Hierarchy",
      items: [
        {
          lead: "Headings:",
          text: "Space Grotesk (Geometric Bold)"
        },
        {
          lead: "Body Copy:",
          text: "Plus Jakarta Sans (Readable Clean Text)"
        },
        {
          lead: "Metrics & Specs:",
          text: "JetBrains Mono (Data & Feasibility)"
        }
      ]
    },
    features: {
      heading: "UX Features",
      items: [
        {
          lead: "Site Feasibility Cards:",
          text: "Power Load & Compliance"
        },
        {
          lead: "Target Personas:",
          text: "Commercial Properties & HOAs"
        },
        {
          lead: "Interactive Accordions:",
          text: "Turnkey Infrastructure Steps"
        }
      ]
    }
  },
  beats: [
    {
      label: "01 / Problem & Narrative",
      heading: "Understanding the Challenge",
      blocks: [
        {
          type: "p",
          text: "EV infrastructure planning involves complex engineering data—such as electrical transformer proximity, load limits, ADA compliance, and municipal codes[cite: 1]. Commercial property developers and HOA boards needed a clean, non-technical platform that clearly maps out pre-construction site capacity before concrete is poured[cite: 1, 4]."
        },
        {
          type: "p",
          text: "The challenge was to design a platform where **technical site evaluations, capital planning, and turnkey project execution** are communicated seamlessly to decision-makers[cite: 1, 2, 4]."
        },
        {
          type: "image",
          image: {
            src: "/Screenshot 2026-10-07 at 6.48.24 PM.jpg",
            alt: "Who We Serve Persona Grid"
          },
          size: "showcase"
        }
      ]
    },
    {
      label: "02 / Approach & Details",
      heading: "Designing a Structured System",
      blocks: [
        {
          type: "p",
          text: "To ensure property managers can evaluate site readiness effortlessly, the design breaks down complex infrastructure stages into structured component blocks[cite: 1]:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Design Tokens & Typography:",
              text: "Geometric Space Grotesk headings paired with clean Plus Jakarta Sans body copy[cite: 2, 4]."
            },
            {
              lead: "Structured Service Breakdown:",
              text: "Components displaying key benefits, audit checklists, and high-impact hardware visuals[cite: 1, 3]."
            },
            {
              lead: "Interactive Accordions:",
              text: "Clear step-by-step guidance on electrical grid assessment, permitting, and hardware installation[cite: 1, 2]."
            },
            {
              lead: "Persona Targeting:",
              text: "Tailored navigation paths for Multi-Family HOAs, Commercial Retail, and Fleet Operations[cite: 1, 2]."
            }
          ]
        },
        {
          type: "pair",
          images: [
            {
              src: "/image_3a1300.jpg",
              alt: "Figma Service Detail Screen"
            },
            {
              src: "/Screenshot 2026-10-07 at 6.48.35 PM.jpg",
              alt: "Why Nkiru Interactive Section"
            }
          ]
        }
      ]
    },
    {
      label: "03 / Result & Deliverables",
      heading: "Design Solution & Impact",
      blocks: [
        {
          type: "p",
          text: "Delivered a complete, high-converting desktop platform layout and reusable Figma component UI kit[cite: 1]:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Figma Desktop System:",
              text: "Full responsive screen layouts and scalable UI library built in 2 weeks[cite: 1]."
            },
            {
              lead: "Clarity in Audits:",
              text: "Converted dense engineering data into visual cards, interactive accordions, and clear decision trees[cite: 1, 2, 3]."
            },
            {
              lead: "Media Curation:",
              text: "Curated high-resolution commercial property and EV charger media to reflect real-world installation environments[cite: 1, 3, 4]."
            }
          ]
        }
      ]
    }
  ],
  next: {
    href: "/coming-soon",
    title: "PlugOnJerseys",
    image: {
      src: "/image/plugonjerseys.png",
      alt: "PlugOnJerseys preview"
    }
  }
};

export default nkiruUiux;
