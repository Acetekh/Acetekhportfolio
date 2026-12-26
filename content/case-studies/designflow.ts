import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_designflow.html
const designflow: CaseStudy = {
  slug: "designflow",
  legacyFile: "case_study_designflow.html",
  seo: {
    title: "DesignFlow",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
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
    title: "Crestone Living Interior Design & Project Management",
    intro: "A luxury interior design and project management platform featuring specialized service offerings, curated portfolio showcases, and interactive before and after room transformation galleries"
  },
  meta: [
    {
      label: "Client",
      value: "Crestone Living"
    },
    {
      label: "Role",
      value: "UI/UX Designer & Frontend Dev"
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
    kind: "cropped",
    image: {
      src: "/image/crestone.png",
      alt: "Crestone Living project mockup"
    },
    crop: "690"
  },
  beats: [
    {
      label: "01 / Problem",
      heading: "Understanding the challenge",
      blocks: [
        {
          type: "p",
          text: "High end interior design firms and project management consultants require digital platforms that seamlessly showcase complex architectural layouts, specialized services like timeline and budget tracking, and dramatic visual transformations without sacrificing minimalist elegance."
        },
        {
          type: "image",
          image: {
            src: "/image/crestone-specialized.png",
            alt: "Challenge Overview"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "02 / Approach & Solution",
      heading: "Designing a seamless experience",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Tech Stack:",
              text: "Developed using HTML5, Tailwind CSS, and vanilla JavaScript to deliver a responsive, lightning fast web experience with smooth gallery filters."
            },
            {
              lead: "Specialized Services & Project Management:",
              text: "Integrated dedicated sections highlighting specialized offerings like lighting design, timeline management, vendor coordination, and budget tracking."
            },
            {
              lead: "Interactive Portfolio & Before/After Gallery:",
              text: "Built category filters (Living Room, Kitchen, Outdoor) alongside immersive visual transformations to demonstrate real project impact."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/crestone-portfolio-all.png",
            alt: "Design Solution Mockups"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "03 / Result",
      heading: "Design solution & results",
      blocks: [
        {
          type: "list",
          items: [
            {
              text: "Delivered a sophisticated digital platform that positions Crestone Living as a premier authority in luxury interior design and project management."
            },
            {
              text: "Successfully met client upgrade requests with clean, performant code additions that elevate user engagement through interactive galleries and structured service breakdowns."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/crestone-gallery-grid.png",
            alt: "Conclusion Results"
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
    text: "I wanted a sophisticated digital platform that positions Crestone Living as a premier authority in luxury interior design and project management and Ace merged both of them seamlessly.",
    author: "Crestone Living",
    role: "Client Review"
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

export default designflow;
