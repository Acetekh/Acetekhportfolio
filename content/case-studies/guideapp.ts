import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/flutter_casestudy_guideapp.html
const guideapp: CaseStudy = {
  slug: "guideapp",
  legacyFile: "flutter_casestudy_guideapp.html",
  seo: {
    title: "Sustainable Living GuideApp",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  look: {
    mainOffset: "md",
    heroSpacing: "8",
    metaCard: "shadow-tight",
    mockupPad: "6",
    beatsSpacing: "loose",
    beatLabel: "neutral",
    lightboxClose: "neutral"
  },
  backLabel: "Back to project",
  hero: {
    title: "Vitalo - Personal training & coaching Framer template",
    intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."
  },
  meta: [
    {
      label: "Client",
      value: "Aruna"
    },
    {
      label: "Role",
      value: "Mobile Dev"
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
      src: "/image/guideapp.png",
      alt: "Vitalo project mockup"
    },
    crop: "680"
  },
  beats: [
    {
      label: "01 / Problem",
      heading: "Understanding the challenge",
      blocks: [
        {
          type: "p",
          text: "The Nigerian luxury real estate market lacks digital platforms that seamlessly blend high end aesthetics with real time property data, advanced investment forecasting, and lightning fast search filters. High net worth buyers in locations like Lekki and Ikoyi require an immersive, friction free digital experience that mirrors physical exclusivity."
        },
        {
          type: "image",
          image: {
            src: "/image/aruna.png",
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
              text: "Built entirely using HTML5, Tailwind CSS for custom styling, and vanilla JavaScript to handle dynamic API image integration and interactive UI components."
            },
            {
              lead: "Interactive Investment Calculators:",
              text: "Developed live calculation components allowing users to dynamically forecast property appreciation, ROI percentages, and hold periods over decades."
            },
            {
              lead: "Curated Layout System:",
              text: "Designed bespoke Bento-style service cards and property grid structures optimized for luxury branding."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/investment.png",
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
              text: "Delivered a fully responsive, high-performance luxury real estate platform featuring dynamic property listings, cinematic tour video embeds, and precise financial projection tools."
            },
            {
              text: "Achieved a flawless cross-device layout with smooth transitions, meeting the high standards expected by modern real estate buyers and tech recruiters alike."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/properties.png",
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
    text: "\"Execution was fast, communication was clear, and the visual detail on the frontend was top-tier.\"",
    author: "Client Name",
    role: "Role @ Company"
  },
  next: {
    href: "/coming-soon",
    title: "Authenticated Watch Hub",
    image: {
      src: "/image/awh.png",
      alt: "PlugOnJerseys preview"
    }
  }
};

export default guideapp;
