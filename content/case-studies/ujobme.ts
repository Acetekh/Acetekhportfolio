import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_ujobme.html
const ujobme: CaseStudy = {
  slug: "ujobme",
  legacyFile: "case_study_ujobme.html",
  seo: {
    title: "UJobMe Case Study ACETEKH",
    description: "UI/UX case study and responsive design system for UJobMe, built by Philip Clement.",
    ogTitle: "UJobMe  UI/UX Case Study by ACETEKH",
    ogDescription: "Explore the design system, user journeys, and UI choices behind UJobMe.",
    ogImage: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791332983/ujobmecasestudy2_mlc1j6.png"
  },
  look: {
    mainOffset: "lg",
    heroSpacing: "6",
    metaCard: "shadow",
    mockupPad: "6",
    beatsSpacing: "compact",
    beatLabel: "neutral",
    lightboxClose: "neutral"
  },
  backLabel: "Back to projects",
  hero: {
    eyebrow: {
      text: "UI/UX Case Study & Design System",
      tone: "orange"
    },
    title: "UJobMe Career Center & Student Job Match Platform",
    intro: "Designing a seamless user journey for students, career centers, and top employers using intuitive visual hierarchy, clear navigation, and scalable design components."
  },
  meta: [
    {
      label: "Client / Platform",
      value: "UJobMe"
    },
    {
      label: "Role",
      value: "UI/UX & Product Designer"
    },
    {
      label: "Focus",
      value: "Design System & User Journey"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "banner",
    image: {
      src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791332983/ujobmecasestudy2_id71on.png",
      alt: "UJobMe Portal Interface"
    },
    height: "md",
    objectTop: false
  },
  tokens: {
    label: "00 / Design Tokens & Visual Language",
    heading: "Design System Architecture",
    cardHeading: "sm",
    colors: {
      heading: "Color Palette",
      items: [
        {
          name: "Primary Orange",
          hex: "#FF8A00",
          usage: "Main CTAs & Brand Identity",
          ring: "10"
        },
        {
          name: "Dark Neutral",
          hex: "#000000",
          usage: "Pills, Header Cards & Contrast",
          ring: "20"
        },
        {
          name: "Soft Light Gray",
          hex: "#F5F5F7",
          usage: "Backgrounds & Clean Containers",
          ring: "10"
        }
      ]
    },
    typography: {
      heading: "Typography Scale",
      items: [
        {
          lead: "Font Family:",
          text: "Inter (Sans-serif) & JetBrains Mono"
        },
        {
          sub: [
            {
              lead: "H1 Hero Title:",
              text: "Inter Bold / 32px – 48px"
            },
            {
              lead: "Section Headings:",
              text: "Inter Bold / 20px – 28px"
            },
            {
              lead: "Body Copy:",
              text: "Inter Regular / 14px – 16px (1.6 Line Height)"
            },
            {
              lead: "Tags & Badges:",
              text: "Inter Medium / 12px (Uppercase Tracking)"
            }
          ]
        }
      ]
    },
    features: {
      heading: "Layout & Spacing",
      items: [
        {
          lead: "Grid System:",
          text: "12-Column Responsive Layout"
        },
        {
          lead: "Spacing Scale:",
          text: "8-point spatial grid (8px, 16px, 24px, 32px, 48px)"
        },
        {
          lead: "Border Radius:",
          text: "16px to 24px (Modern Rounded Cards)"
        },
        {
          lead: "Accessibility:",
          text: "WCAG AAA Compliant contrast ratio on text & interactive triggers"
        }
      ]
    }
  },
  beats: [
    {
      label: "01 / Challenge & User Journey",
      heading: "Simplifying Complex Career Portals",
      blocks: [
        {
          type: "p",
          text: "Career service portals frequently suffer from cognitive overload cluttered filter controls, unclear account handoffs between universities and candidates, and low scannability for fast-paced job applications."
        },
        {
          type: "p",
          text: "The goal was to own the visual hierarchy from first sign up to daily exploration , creating distinct, intuitive paths for candidates seeking university career centers while keeping job discovery effortless."
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791332983/ujobmecasestudy_mlc1j6.png",
            alt: "Company Discovery View"
          },
          size: "showcase"
        }
      ]
    },
    {
      label: "02 / Design Approach",
      heading: "Visual Hierarchy & Cognitive Load Management",
      blocks: [
        {
          type: "p",
          text: "Applying fundamental UX psychology principles (such as Hick's Law and Gestalt principles), the interface prioritizes high-value actions while eliminating visual noise:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Split-Screen Entry Architecture:",
              text: "Direct distinction between direct UJobMe user login and university-partnered Career Center access."
            },
            {
              lead: "Frictionless Filtering & Choice Architecture:",
              text: "Unified search bar grouping keyword search, contract type, and geographical location into a single pill-shaped component to minimize cognitive effort."
            },
            {
              lead: "Scannable Opportunity Cards:",
              text: "Structured job listings highlighting role title, location, contract type, and fresh post timestamps in a clean layout with generous whitespace."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791332983/ujobmecasestudy3_vgjnp3.png",
            alt: "Job Search Interface"
          },
          size: "showcase"
        }
      ]
    },
    {
      label: "03 / Implementation & Scannability",
      heading: "Company Insights & Dynamic Layouts",
      blocks: [
        {
          type: "p",
          text: "To give applicants confidence before applying, employer profile pages balance corporate metrics with authentic media:"
        },
        {
          type: "list",
          items: [
            {
              lead: "Structured Metadata Banner:",
              text: "Highlighting company size, sector, and location using crisp icon-label groupings."
            },
            {
              lead: "Culture Media Carousel:",
              text: "Integrated visual gallery giving applicants immediate insight into workplace environment."
            },
            {
              lead: "Responsive Grid Layouts:",
              text: "Engineered layout components that adapt fluidly across desktop, tablet, and mobile views."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791332984/ujobmecasestudy1_blgr33.png",
            alt: "Employer Details View"
          },
          size: "showcase"
        }
      ]
    }
  ],
  next: {
    href: "/coming-soon",
    title: "Crestone Living",
    image: {
      src: "/image/crestone.png",
      alt: "Crestone Living preview"
    }
  }
};

export default ujobme;
