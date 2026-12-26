import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_awh.html
const awh: CaseStudy = {
  slug: "awh",
  legacyFile: "case_study_awh.html",
  seo: {
    title: "AWH — Luxury Timepieces & WhatsApp Concierge",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  look: {
    mainOffset: "md",
    heroSpacing: "8",
    metaCard: "shadow",
    mockupPad: "6",
    beatsSpacing: "loose",
    beatLabel: "brand",
    lightboxClose: "brand"
  },
  backLabel: "Back to project",
  hero: {
    title: "Authenticated Watch Hub",
    intro: "A bespoke digital boutique built for high end collectors to browse curated timepieces, initiate direct WhatsApp purchases, and manage watch selling or trading requests."
  },
  meta: [
    {
      label: "Client",
      value: "AWH"
    },
    {
      label: "Role",
      value: "Frontend Dev"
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
      src: "/image/awh.png",
      alt: "AWH Collection Showcase"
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
          text: "High-end luxury timepiece trading relies heavily on discretion, personal trust, and immediate communication. Traditional e-commerce shopping carts introduce friction for multi-thousand dollar acquisitions. The client needed an exclusive, minimalist obsidian-and-gold digital presence that instantly showcases curated luxury inventories from brands like Rolex, Hublot, and Cartier, while routing orders directly through secure WhatsApp concierge chats."
        },
        {
          type: "image",
          image: {
            src: "/image/watch-ecosystem.png",
            alt: "Ecosystem and Services Overview"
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
              text: "Engineered cleanly with HTML5, custom Tailwind CSS utility styling for the luxury dark palette, and dynamic JavaScript handlers."
            },
            {
              lead: "WhatsApp Order Integration:",
              text: "Developed seamless checkout redirection that formats product inquiries directly into pre-filled WhatsApp purchase payloads."
            },
            {
              lead: "Buy, Sell & Trade Architecture:",
              text: "Integrated dedicated concierge service pathways enabling clients to submit pieces for evaluation, liquidation, or direct trade."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/watch-hero.png",
            alt: "Shop Catalog Mockups"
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
              text: "Delivered a fully responsive luxury watch boutique complete with dynamic brand filters, verified pedigree badges, and frictionless WhatsApp inquiry channels."
            },
            {
              text: "Provided the client with an elite digital storefront that elevates their brand identity and accelerates client conversions across private collectors."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/watch-details.png",
            alt: "Trust Architecture and Footer"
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
    text: "I wanted a simple and effective solution for managing my watch collection. The platform exceeded my expectations with its intuitive interface and robust features.",
    author: "AWH Founder",
    role: "Private Collector"
  },
  next: {
    href: "/coming-soon",
    title: "PMC",
    image: {
      src: "/image/pmc.png",
      alt: "PlugOnJerseys preview"
    }
  }
};

export default awh;
