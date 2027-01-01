import type { StoryStudy } from "./types";

const crestone: StoryStudy = {
  slug: "crestone",
  legacyFile: "case_study_crestone.html",
  seo: {
    title: "Crestone Living",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  quote: {
    meta: ["Feedback", "Verified Project"],
    text: "I wanted a sophisticated digital platform that positions Crestone Living as a premier authority in luxury interior design and project management and Ace merged both of them seamlessly.",
    author: "Mr Emmanuel",
    role: "Crestone Living"
  },
  story: {
    panel: "#5d6a4d",
    dark: "#131311",
    name: "Crestone Living",
    line: "A website for an interior design and project management company in Lagos, with their real projects up front.",
    liveUrl: "https://acetekh.github.io/Living/",
    art: {
      laptop: { src: "/image/cs-crestone-desktop-top.png", alt: "Crestone Living home page on a laptop" }
    },
    facts: [
      { label: "Client", value: "Crestone Living" },
      { label: "My role", value: "UI/UX Designer and Frontend Developer" },
      { label: "Time", value: "2 weeks" },
      { label: "Year", value: "2026" }
    ],
    tools: [
      { icon: "simple-icons:html5", name: "HTML" },
      { icon: "simple-icons:css", name: "CSS" },
      { icon: "simple-icons:javascript", name: "JavaScript" }
    ],
    result: {
      title: "One site for both sides of the business.",
      text: "The interiors and the project management sit together, which is what the client asked for."
    },
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "They design rooms and run the whole project. The site had to say both.",
        cards: [
          {
            title: "Problem",
            text: "People see an interior design company and miss the other half: budgets, timelines and contractors."
          },
          {
            title: "Goal",
            text: "Look as refined as their rooms while making the project management side easy to find."
          },
          {
            title: "Solution",
            text: "Separate sections for design and management, a portfolio you can filter and a gallery with a before and after slider."
          }
        ]
      },
      {
        kind: "parts",
        label: "Inside the site",
        heading: "Design on one side, planning on the other.",
        items: [
          {
            image: {
              src: "/image/cs-crestone-services.png",
              alt: "Four service cards over a photo of a living room",
              width: 2110,
              height: 1310
            },
            title: "The design services",
            text: "Four photo cards for homes, accessories, floor plans and furniture.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-crestone-process.png",
              alt: "Four numbered steps from discovery to execution",
              width: 1840,
              height: 520
            },
            title: "How a project runs",
            text: "Four steps so new clients know what happens after the first call.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-crestone-portfolio.png",
              alt: "Portfolio page with filter buttons",
              width: 2160,
              height: 1400
            },
            title: "Their own projects",
            text: "Filter by living room, kitchen or outdoor. The photos are from rooms they worked on."
          },
          {
            image: {
              src: "/image/cs-crestone-before.png",
              alt: "Before and after slider",
              width: 1290,
              height: 806
            },
            title: "Before and after",
            text: "Drag the handle to compare a space before and after the work."
          },
          {
            image: {
              src: "/image/cs-crestone-extra.png",
              alt: "Four extra services with icons",
              width: 2160,
              height: 620
            },
            title: "The management side",
            text: "Lighting, timelines, vendors and budgets get their own row.",
            wide: true
          }
        ]
      },
      {
        kind: "style",
        label: "Colours",
        heading: "A soft sage from the walls in the first photo.",
        text: "Everything else is black and white so the rooms bring the colour.",
        colors: [
          { name: "Black", hex: "#000000" },
          { name: "Sage", hex: "#7e8c6b" },
          { name: "Off white", hex: "#f8f9fa" },
          { name: "White", hex: "#ffffff" }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The full page on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "acetekh.github.io/Living",
        desktop: {
          src: "/image/cs-crestone-desktop-long.png",
          alt: "Crestone Living on a laptop",
          width: 1800,
          height: 7308
        },
        phone: {
          src: "/image/cs-crestone-phone-long.png",
          alt: "Crestone Living on a phone",
          width: 585,
          height: 12280
        }
      }
    ]
  }
};

export default crestone;
