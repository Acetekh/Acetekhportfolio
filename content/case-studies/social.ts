import type { StoryStudy } from "./types";

const social: StoryStudy = {
  slug: "social",
  legacyFile: "case_study_social.html",
  seo: {
    title: "SocialLite Social Growth Agency Landing Page Case Study",
    description: "A vibrant social growth and creative agency web application featuring interactive service architectures, campaign case studies, and proof carousels.",
    ogTitle: "ACETEKH SocialLite UI & Frontend Case Study",
    ogDescription: "High-impact creative agency frontend engineering and UI design case study."
  },
  story: {
    panel: "linear-gradient(165deg, #1d4ed8, #3b82f6)",
    dark: "#0f172a",
    screen: "#4888ff",
    font: "inter",
    name: "SocialLite",
    line: "A landing page for a made up social media agency, built around the thing it sells: the feed.",
    liveUrl: "https://social-lite-tau.vercel.app/",
    art: {
      laptop: { src: "/image/cs-social-desktop-top.png", alt: "SocialLite home page on a laptop" }
    },
    facts: [
      { label: "Project", value: "Personal concept" },
      { label: "My role", value: "Frontend Developer" },
      { label: "Time", value: "2 days" },
      { label: "Year", value: "2026" }
    ],
    tools: [
      { icon: "simple-icons:html5", name: "HTML" },
      { icon: "simple-icons:tailwindcss", name: "Tailwind CSS" },
      { icon: "simple-icons:javascript", name: "JavaScript" }
    ],
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "Show the work before asking for a call.",
        cards: [
          {
            title: "Problem",
            text: "Agency sites talk a lot about growth and engagement, but you often reach the contact form without seeing what they make."
          },
          {
            title: "Goal",
            text: "A page where you get what the agency does in the first screen, just from looking at it."
          },
          {
            title: "Solution",
            text: "The hero is a small social feed. Services, campaigns and client videos follow in cards you can scan quickly."
          }
        ]
      },
      {
        kind: "style",
        label: "Fonts and colours",
        heading: "A clear blue sky with teal buttons.",
        text: "The sky takes over the first screen and fades into a pale blue page. Teal is kept for the things you can press.",
        font: {
          name: "Inter",
          sample: "Effortless social media growth.",
          weights: [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700]
          ]
        },
        colors: [
          { name: "Ink", hex: "#0f172a" },
          { name: "Sky", hex: "#3b82f6" },
          { name: "Teal", hex: "#0d9fae" },
          { name: "Page", hex: "#eaf1fd" },
          { name: "Text", hex: "#475569" },
          { name: "Cards", hex: "#ffffff" }
        ]
      },
      {
        kind: "parts",
        label: "Inside the page",
        heading: "Every section is made of cards.",
        text: "The brands, reviews and numbers are all made up for the concept.",
        items: [
          {
            image: {
              src: "/image/cs-social-feed.png",
              alt: "Hero cards that look like social posts",
              width: 1560,
              height: 880
            },
            title: "The feed",
            text: "Posts, a review and a reel sit together in the hero like they would on a profile.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-social-bento.png",
              alt: "Grid of four cards about the platform",
              width: 1640,
              height: 1230
            },
            title: "The overview",
            text: "Four cards with small drawings of the product instead of long paragraphs."
          },
          {
            image: {
              src: "/image/cs-social-services.png",
              alt: "List of services next to a preview",
              width: 1640,
              height: 980
            },
            title: "Pick a service",
            text: "Choose one on the left and the picture on the right changes with it."
          },
          {
            image: {
              src: "/image/cs-social-campaigns.png",
              alt: "Campaign cards, the first one is open",
              width: 1660,
              height: 980
            },
            title: "Campaigns that open up",
            text: "The one you point at gets wider and shows its story while the others wait.",
            wide: true
          }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The full page on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "social-lite-tau.vercel.app",
        desktop: {
          src: "/image/cs-social-desktop-long.png",
          alt: "SocialLite on a laptop",
          width: 1800,
          height: 7266
        },
        phone: { src: "/image/cs-social-phone-long.png", alt: "SocialLite on a phone", width: 585, height: 12006 }
      }
    ]
  }
};

export default social;
