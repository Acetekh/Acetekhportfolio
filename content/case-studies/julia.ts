import type { StoryStudy } from "./types";

const julia: StoryStudy = {
  slug: "julia",
  legacyFile: "julia.html",
  seo: {
    title: "Julia Ibenacho Portfolio Case Study ACETEKH",
    description: "A 24-hour rapid turnaround luxury portfolio web application engineered for Julia Ibenacho, Content Strategist and Project Manager.",
    ogTitle: "ACETEKH Julia Ibenacho Portfolio Case Study",
    ogDescription: "Rapid 24-hour design and frontend delivery using HTML, Tailwind CSS, and JavaScript."
  },
  quote: {
    meta: ["Feedback", "Verified Project"],
    text: "I needed a clean executive portfolio ready before my Friday interview, and Ace delivered a flawless job by Thursday night. By Saturday I got the job, and I'm thankful. The speed and quality were on point.",
    author: "Julia Ibenacho",
    role: "Content Strategist & Project Manager"
  },
  story: {
    panel: "#111827",
    dark: "#111827",
    screen: "#f9f6f3",
    font: "inter",
    name: "Julia Ibenacho",
    line: "A portfolio for a project manager with an interview on Friday. She asked on Wednesday and it was live on Thursday night.",
    liveUrl: "https://julia-phi-one.vercel.app/",
    art: {
      laptop: { src: "/image/cs-julia-desktop-top.png", alt: "Julia Ibenacho's portfolio on a laptop" }
    },
    facts: [
      { label: "Client", value: "Julia Ibenacho" },
      { label: "My role", value: "Frontend Developer" },
      { label: "Time", value: "24 hours" },
      { label: "Year", value: "2026" }
    ],
    tools: [
      { icon: "simple-icons:html5", name: "HTML" },
      { icon: "simple-icons:tailwindcss", name: "Tailwind CSS" },
      { icon: "simple-icons:javascript", name: "JavaScript" }
    ],
    result: {
      title: "She got the job.",
      text: "The site went live on Thursday night, the interview was on Friday and by Saturday she was hired."
    },
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "She needed something better than a CV, and she needed it by Friday.",
        cards: [
          {
            title: "Problem",
            text: "Julia had an interview coming up for a role that mixes project management and content strategy. A template wouldn't show the kind of events and campaigns she runs."
          },
          {
            title: "Goal",
            text: "One page she could open in the interview that explains what she does, how she works and who she has worked with."
          },
          {
            title: "Solution",
            text: "A calm single page site with her services, her process, her projects and short clips from behind the scenes."
          }
        ]
      },
      {
        kind: "steps",
        label: "The four days",
        heading: "Wednesday to Saturday.",
        items: [
          {
            when: "Wed",
            title: "She reached out",
            text: "The interview was two days away and there was no site yet."
          },
          {
            when: "Thu",
            title: "It went live",
            text: "The whole page was finished and online by the evening, so she had time to practise with it."
          },
          { when: "Fri", title: "The interview", text: "She walked in with a real link to show." },
          { when: "Sat", title: "She got the job", text: "She sent the good news the next day." }
        ]
      },
      {
        kind: "style",
        label: "Fonts and colours",
        heading: "Warm paper, dark navy and lots of space.",
        text: "Inter for everything, set big and tight in the headings. The colours stay quiet so her photos and clips do the talking.",
        font: {
          name: "Inter",
          sample: "A process built for clarity and execution.",
          weights: [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700]
          ]
        },
        colors: [
          { name: "Navy", hex: "#111827" },
          { name: "Paper", hex: "#f9f6f3" },
          { name: "Sand", hex: "#efe8e0" },
          { name: "White", hex: "#ffffff" },
          { name: "Soft text", hex: "#4b5563" }
        ]
      },
      {
        kind: "parts",
        label: "Inside the page",
        heading: "Each section answers a question an interviewer would ask.",
        items: [
          {
            image: {
              src: "/image/cs-julia-services.png",
              alt: "Services section with four photo cards",
              width: 1920,
              height: 1390
            },
            title: "What do you do?",
            text: "Four cards for content strategy, project management, stakeholder coordination and operations."
          },
          {
            image: {
              src: "/image/cs-julia-process.png",
              alt: "Process section with four steps",
              width: 1920,
              height: 1410
            },
            title: "How do you work?",
            text: "Four steps from the first call to the review at the end."
          },
          {
            image: {
              src: "/image/cs-julia-videos.png",
              alt: "Row of video cards from events",
              width: 2060,
              height: 1090
            },
            title: "Have you done this before?",
            text: "A row of short clips from fashion week, concerts and meetings. They slide sideways and play on the page.",
            wide: true
          }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The full page on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "julia-phi-one.vercel.app",
        desktop: {
          src: "/image/cs-julia-desktop-long.png",
          alt: "Julia's portfolio on a laptop",
          width: 1800,
          height: 11284
        },
        phone: {
          src: "/image/cs-julia-phone-long.png",
          alt: "Julia's portfolio on a phone",
          width: 585,
          height: 12280
        }
      }
    ]
  }
};

export default julia;
