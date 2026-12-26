import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_remote.html
const remote: CaseStudy = {
  slug: "remote",
  legacyFile: "case_study_remote.html",
  seo: {
    title: "Remote SaaS Landing Page & Platform UI Case Study",
    description: "A modern SaaS landing page and remote talent platform built with high-converting layouts, interactive pricing architecture, and clean UI engineering.",
    ogTitle: "ACETEKH Remote Platform UI & Frontend Case Study",
    ogDescription: "Explore the design system, conversion-focused pricing architecture, and frontend execution for Remote."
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
    title: "Remote Global Talent & Virtual Assistant Platform",
    intro: "A high conversion SaaS landing experience engineered to bridge international founders with elite vetted assistants through transparent pricing, structured workflow timelines, and interactive proof points."
  },
  meta: [
    {
      label: "Project Type",
      value: "Personal / Concept Product"
    },
    {
      label: "Role",
      value: "Frontend Dev"
    },
    {
      label: "Timeline",
      value: "2 days"
    },
    {
      label: "Year",
      value: "2026"
    }
  ],
  mockup: {
    kind: "cropped",
    image: {
      src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793882974/Screenshot_2026-11-05_at_1.48.23_PM_buimqi.png",
      alt: "Remote platform hero landing mockup"
    },
    crop: "690"
  },
  beats: [
    {
      label: "01 / Problem",
      heading: "Untangling the remote staffing friction",
      blocks: [
        {
          type: "p",
          text: "Most virtual assistant and remote staffing marketplaces fail to convert prospective clients because their onboarding workflows appear chaotic and unorganized. Hiring managers hesitate to outsource sensitive tasks without a transparent, predictable roadmap that details how vetting, discovery, and systems integration take place."
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793882948/Screenshot_2026-11-05_at_1.48.08_PM_s9zzvt.png",
            alt: "Remote Staffing Process and Methodology"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "02 / Approach & Solution",
      heading: "High clarity SaaS interaction design",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Clean Micro-Interactions:",
              text: "Crafted an asymmetric hero interface displaying active collaborator avatars, live call indicators, and real time task notifications to immediately visualize collaboration in action."
            },
            {
              lead: "Linear Process Flow:",
              text: "Designed an alternating 4 step vertical timeline (Discovery & Audit, Talent Blueprint, Vetted Matching, Trial & Refinement) with clear typographic hierarchies and icon anchors."
            },
            {
              lead: "Frictionless Pricing Architecture:",
              text: "Implemented transparent, side by side tier cards distinguishing Standard part-time assistance from full-time Professional dedicated support with bold visual emphasis on the primary tier."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793882963/Screenshot_2026-11-05_at_1.47.51_PM_xoiosm.png",
            alt: "Transparent SaaS Pricing System"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "03 / Result",
      heading: "Proof-driven conversion layout",
      blocks: [
        {
          type: "list",
          items: [
            {
              text: "Built a modular, responsive design system engineered with crisp borders, soft elevation, and purple accent tokens that establish enterprise legitimacy."
            },
            {
              text: "Surrounded video demo triggers with verified testimonial cards citing tangible business outcomes, such as 50% response time reductions and over $4,000 monthly cost savings."
            },
            {
              text: "Structured the layout with semantic HTML and Tailwind utility patterns, ensuring instant performance scores and zero layout shifts."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1793882903/Screenshot_2026-11-05_at_1.47.38_PM_chjq6f.png",
            alt: "Verified Client Testimonials and Social Proof"
          },
          size: "classic"
        }
      ]
    }
  ],
  quote: {
    meta: [
      "Design Philosophy",
      "Self Directed Project"
    ],
    text: "\"When designing SaaS platforms that handle essential talent operations, clarity is trust. If pricing is hidden or the vetting process is vague, users leave. High visual hierarchy directly dictates customer conviction.\"",
    author: "Philip Clement",
    role: "Lead Design Engineer"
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

export default remote;
