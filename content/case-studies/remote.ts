import type { StoryStudy } from "./types";

const remote: StoryStudy = {
  slug: "remote",
  legacyFile: "case_study_remote.html",
  seo: {
    title: "Remote SaaS Landing Page & Platform UI Case Study",
    description: "A modern SaaS landing page and remote talent platform built with high-converting layouts, interactive pricing architecture, and clean UI engineering.",
    ogTitle: "ACETEKH Remote Platform UI & Frontend Case Study",
    ogDescription: "Explore the design system, conversion-focused pricing architecture, and frontend execution for Remote."
  },
  story: {
    panel: "#4f46e5",
    dark: "#111827",
    screen: "#ffffff",
    font: "inter",
    name: "Remote",
    line: "A landing page concept for a service that matches companies with remote assistants.",
    liveUrl: "https://remote-olive.vercel.app/",
    art: {
      laptop: { src: "/image/cs-remote-desktop-hero.png", alt: "Remote home page on a laptop" }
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
        heading: "Hiring someone you've never met needs a page that explains itself.",
        cards: [
          {
            title: "Problem",
            text: "Most staffing sites ask you to sign up before they tell you how it works or what it costs."
          },
          {
            title: "Goal",
            text: "Answer the big questions on one page: who it's for, what happens after you sign up and how much it is."
          },
          {
            title: "Solution",
            text: "A clean page that goes from the promise to the process to the price, with the questions people ask at the end."
          }
        ]
      },
      {
        kind: "parts",
        label: "Inside the page",
        heading: "From the promise to the price.",
        text: "The prices, reviews and numbers are sample content.",
        items: [
          {
            image: {
              src: "/image/cs-remote-hero.png",
              alt: "Hero photo with small status cards on it",
              width: 1000,
              height: 960
            },
            title: "Work in progress",
            text: "Cursors, a call and a finished task float over the photo, so you can picture the team working together."
          },
          {
            image: {
              src: "/image/cs-remote-process.png",
              alt: "Timeline with five steps",
              width: 1560,
              height: 1400
            },
            title: "Five clear steps",
            text: "The process runs down a line from the first audit to scaling the team."
          },
          {
            image: {
              src: "/image/cs-remote-benefits.png",
              alt: "Cards about cost, quality and flexibility",
              width: 1870,
              height: 1120
            },
            title: "Reasons you can see",
            text: "Savings, quality and flexible hours each get a small drawing.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-remote-who.png",
              alt: "Six cards for different kinds of teams",
              width: 1900,
              height: 860
            },
            title: "Find yourself",
            text: "Six kinds of teams, each with one line on how an assistant helps."
          },
          {
            image: {
              src: "/image/cs-remote-pricing.png",
              alt: "Two pricing plans side by side",
              width: 1330,
              height: 820
            },
            title: "Prices up front",
            text: "Two plans next to each other, with the popular one outlined."
          }
        ]
      },
      {
        kind: "style",
        label: "Fonts and colours",
        heading: "White, grey and one strong indigo.",
        text: "Inter keeps it simple. Indigo marks the links, icons and buttons, so you always know where to go next.",
        font: {
          name: "Inter",
          sample: "Plans that fit your needs.",
          weights: [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700]
          ]
        },
        colors: [
          { name: "Dark", hex: "#111827" },
          { name: "Indigo", hex: "#4f46e5" },
          { name: "Text", hex: "#6b7280" },
          { name: "Sections", hex: "#f9fafb" },
          { name: "White", hex: "#ffffff" }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The full page on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "remote-olive.vercel.app",
        desktop: { src: "/image/cs-remote-desktop-page.png", alt: "Remote on a laptop", width: 1800, height: 8682 },
        phone: { src: "/image/cs-remote-phone-long.png", alt: "Remote on a phone", width: 585, height: 12280 }
      }
    ]
  }
};

export default remote;
