import type { StoryStudy } from "./types";

const ujobme: StoryStudy = {
  slug: "ujobme",
  legacyFile: "case_study_ujobme.html",
  seo: {
    title: "UJobMe Case Study ACETEKH",
    description: "UI/UX case study and responsive design system for UJobMe, built by Philip Clement.",
    ogTitle: "UJobMe  UI/UX Case Study by ACETEKH",
    ogDescription: "Explore the design system, user journeys, and UI choices behind UJobMe.",
    ogImage: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791332983/ujobmecasestudy2_id71on.png"
  },
  story: {
    panel: "#f09235",
    panelInk: true,
    dark: "#0b0b0b",
    font: "poppins",
    name: "uJobMe",
    line: "A job platform for students and their universities. I designed how you log in, find companies and choose a job.",
    art: {
      laptop: { src: "/image/cs-ujobme-search.png", alt: "uJobMe job search on a laptop" }
    },
    facts: [
      { label: "Client", value: "uJobMe" },
      { label: "My role", value: "UI/UX and Product Designer" },
      { label: "Platform", value: "Web" },
      { label: "Year", value: "2026" }
    ],
    tools: [
      { icon: "simple-icons:figma", name: "Figma" }
    ],
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "Two kinds of users, one front door.",
        cards: [
          {
            title: "Problem",
            text: "Career sites pile on filters, and students often can't tell if they should use their own account or the one from their school."
          },
          {
            title: "Goal",
            text: "Make the first choice obvious, then help people compare companies and jobs without reading everything."
          },
          {
            title: "Solution",
            text: "A login split in two, one search bar that stays familiar and cards that always show the same details in the same place."
          }
        ]
      },
      {
        kind: "steps",
        label: "The approach",
        heading: "I followed one student from login to job.",
        items: [
          { when: "01", title: "Get in", text: "Use your own account or go through your school." },
          { when: "02", title: "Look around", text: "Search companies by name or industry." },
          {
            when: "03",
            title: "Compare",
            text: "Read the job, the contract, the city and when it was posted."
          },
          { when: "04", title: "Decide", text: "Open the company to see the people and the place." }
        ]
      },
      {
        kind: "parts",
        label: "The screens",
        heading: "Four screens that carry the whole journey.",
        items: [
          {
            image: {
              src: "/image/cs-ujobme-login.png",
              alt: "Login page split between uJobMe and Career Center",
              width: 2400,
              height: 1640
            },
            title: "Log in",
            text: "Your account on the left, your school on the right. Nobody has to guess.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-ujobme-companies.png",
              alt: "Company search with two company cards",
              width: 2860,
              height: 1690
            },
            title: "Find a company",
            text: "Every card has the logo, the industry, the size and a button to the open jobs."
          },
          {
            image: {
              src: "/image/cs-ujobme-search.png",
              alt: "Job search with a list of jobs",
              width: 2660,
              height: 1690
            },
            title: "Find a job",
            text: "One bar for keyword, contract and city. The title is the boldest thing on each card."
          },
          {
            image: {
              src: "/image/cs-ujobme-company.png",
              alt: "Company page with photos and key facts",
              width: 2900,
              height: 1390
            },
            title: "Meet the company",
            text: "Photos of the team come first, with the key facts in one black bar below.",
            wide: true
          }
        ]
      },
      {
        kind: "parts",
        label: "The components",
        heading: "A few pieces that show up everywhere.",
        items: [
          {
            image: {
              src: "/image/cs-ujobme-filter.png",
              alt: "Black search bar with three fields",
              width: 2820,
              height: 310
            },
            title: "Search bar",
            text: "Three fields held together in one black shape, so it reads as one thing.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-ujobme-card.png",
              alt: "Job card for a UX content design intern",
              width: 2240,
              height: 520
            },
            title: "Job card",
            text: "Company, title, contract and place, always in the same order.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-ujobme-band.png",
              alt: "Black bar with company type, sector and location",
              width: 2810,
              height: 310
            },
            title: "Fact bar",
            text: "Type, sector and location at a glance, with an icon for each.",
            wide: true
          }
        ]
      },
      {
        kind: "style",
        label: "Fonts and colours",
        heading: "Black, white and a friendly orange.",
        text: "Poppins is round and easy to read, which suits a site for students. Orange is saved for the main button and the logo.",
        font: {
          name: "Poppins",
          sample: "Discover the companies.",
          weights: [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700]
          ]
        },
        colors: [
          { name: "Black", hex: "#000000" },
          { name: "Orange", hex: "#f09235" },
          { name: "Grey", hex: "#f5f5f5" },
          { name: "White", hex: "#ffffff" }
        ]
      }
    ]
  }
};

export default ujobme;
