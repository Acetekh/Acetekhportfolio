import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/julia.html
const julia: CaseStudy = {
  slug: "julia",
  legacyFile: "julia.html",
  seo: {
    title: "Julia Ibenacho Portfolio Case Study ACETEKH",
    description: "A 24-hour rapid turnaround luxury portfolio web application engineered for Julia Ibenacho, Content Strategist and Project Manager.",
    ogTitle: "ACETEKH Julia Ibenacho Portfolio Case Study",
    ogDescription: "Rapid 24-hour design and frontend delivery using HTML, Tailwind CSS, and JavaScript."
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
    title: "Julia Ibenacho Content Strategy & Project Management",
    intro: "A bespoke luxury portfolio web application built with a 24hour turnaround to translate high stakes entertainment operations, strategic frameworks, and campaign execution into an immediate career defining win."
  },
  meta: [
    {
      label: "Client",
      value: "Julia Ibenacho"
    },
    {
      label: "Role",
      value: "Frontend Dev"
    },
    {
      label: "Duration",
      value: "24 Hours (Wednesday – Thursday)"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "cropped",
    image: {
      src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793881702/Screenshot_2026-11-05_at_1.28.04_PM_szfg9y.png",
      alt: "Julia Ibenacho project hero showcase"
    },
    crop: "690"
  },
  beats: [
    {
      label: "01 / Problem",
      heading: "High stakes on a 48-hour clock",
      blocks: [
        {
          type: "p",
          text: "Julia reached out on a Wednesday with a time critical mission: she had a pivotal interview on Friday that required a live, high caliber portfolio to substantiate her credentials as both a Project Manager and Content Strategist. Template builders could not deliver the tailored visual prestige or specific operational narrative required to showcase her work across high visibility entertainment campaigns like Fashion Fable Runway Africa."
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793881869/Screenshot_2026-11-05_at_1.30.34_PM_ahcvmi.png",
            alt: "Services and Strategic Alignment"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "02 / Approach & Solution",
      heading: "Rapid sprint, clean architecture",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Lean Tech Stack:",
              text: "Built purely with HTML5, Tailwind CSS, and vanilla JavaScript for instantaneous page load speeds, clean DOM rendering, and absolute layout responsiveness."
            },
            {
              lead: "Operational Clarity:",
              text: "Balanced her dual expertise by breaking down services into distinct operational pillars Content Strategy, Project Management, Stakeholder Coordination, and Operational Structuring."
            },
            {
              lead: "Narrative Process Mapping:",
              text: "Designed a structured 4 step workflow (Discovery & Alignment, Strategic Roadmap, Active Orchestration, Delivery & Optimization) to prove business value to prospective employers."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793881907/Screenshot_2026-11-05_at_1.30.55_PM_qt5p2r.png",
            alt: "Strategic Process Framework"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "03 / Result",
      heading: "Delivered overnight, job secured",
      blocks: [
        {
          type: "list",
          items: [
            {
              text: "Shipped the complete single-page application Thursday night beating her Friday morning presentation deadline and giving her ample time to rehearse with the live production site."
            },
            {
              text: "Equipped her application with tangible credibility through dynamic campaign metrics and interactive behind the scenes video galleries."
            },
            {
              text: "By Saturday morning, Julia closed the deal and landed the job, validating the direct career ROI of custom, high velocity design engineering."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793881919/Screenshot_2026-11-05_at_1.31.15_PM_nxq78i.png",
            alt: "Execution Gallery and Case Studies"
          },
          size: "classic"
        }
      ]
    }
  ],
  quote: {
    meta: [
      "Feedback",
      "Verified Project"
    ],
    text: "I needed a clean executive portfolio ready before my Friday for an interview and Ace delivered a flawless job by Thursday night. By Saturday, I got the job and i am thankfull. The speed and quality was on point.",
    author: "Julia Ibenacho",
    role: "Content Strategist & Project Manager"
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

export default julia;
