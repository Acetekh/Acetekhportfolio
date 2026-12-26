import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_plug.html
const plug: CaseStudy = {
  slug: "plug",
  legacyFile: "case_study_plug.html",
  seo: {
    title: "Plugonjersey",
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
    title: "PlugOnJerseys Premium Sports Apparel Storefront & WhatsApp E-Commerce",
    intro: "A custom built e-commerce storefront featuring curated jersey collections, interactive category filtering, and direct to WhatsApp order generation."
  },
  meta: [
    {
      label: "Client",
      value: "PlugOnJerseys"
    },
    {
      label: "Role",
      value: "Frontend Developer"
    },
    {
      label: "Duration",
      value: "1 week"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "cropped",
    image: {
      src: "/image/plugonjerseys.png",
      alt: "PlugOnJerseys Homepage Mockup"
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
          text: "High demand apparel ventures often struggle with clunky checkout funnels, slow cart updates, and fragmented customer communications. PlugOnJerseys needed a sleek, high-end digital storefront that highlights premium streetwear and retro heritage jerseys while allowing customers to transition smoothly from browsing collections to completing orders instantly."
        },
        {
          type: "image",
          image: {
            src: "/image/plugon-shop.png",
            alt: "Shop & Category Filtering"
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
              text: "Engineered using HTML5, Tailwind CSS for custom dark-mode styling, and vanilla JavaScript to handle bag states and dynamic UI interactions."
            },
            {
              lead: "Direct WhatsApp Checkout:",
              text: "Integrated automated order generation that routes bag contents straight to WhatsApp when users hit the buy button, streamlining conversions."
            },
            {
              lead: "Advanced Filtering & Layouts:",
              text: "Implemented responsive category filters (Country Jersey, Team Club Jersey, Training / Tracksuits) for fast, friction free inventory browsing."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/plugon-cart.png",
            alt: "Cart & WhatsApp Checkout Flow"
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
              text: "Delivered a fully responsive, high-performance sports apparel storefront optimized for mobile and desktop shoppers alike."
            },
            {
              text: "Successfully streamlined client sales operations through an automated WhatsApp checkout pipeline that minimizes drop offs and accelerates order processing."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/plugon-hero.png",
            alt: "Final Storefront Overview"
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
    text: "I contacted AceTekh with a clear vision for my sports apparel brand, and he delivered beyond my expectations. The attention to detail and the seamless integration of features made all the difference.",
    author: "PlugOnJerseys Owner",
    role: "Client Review"
  },
  next: {
    href: "/coming-soon",
    title: "Crestone Living",
    image: {
      src: "/image/crestone.png",
      alt: "PlugOnJerseys preview"
    }
  }
};

export default plug;
