import type { StoryStudy } from "./types";

const aruna: StoryStudy = {
  slug: "aruna",
  legacyFile: "case_study_aruna.html",
  seo: {
    title: "Aruna real estate",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  story: {
    panel: "#c5a059",
    panelInk: true,
    dark: "#1a1a1a",
    screen: "#f7f6f4",
    font: "playfair",
    name: "Aruna",
    line: "A real estate site where you can search homes, take a video tour and see what a property could be worth later.",
    liveUrl: "https://acetekh.github.io/aruna-estate/",
    art: {
      phones: [
        { src: "/image/cs-aruna-phone-top.png", alt: "Aruna home page on a phone" },
        { src: "/image/cs-aruna-phone-listings.png", alt: "Aruna listings on a phone" }
      ]
    },
    facts: [
      { label: "Project", value: "Personal project" },
      { label: "My role", value: "Frontend Developer" },
      { label: "Time", value: "2 weeks" },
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
        heading: "Expensive homes deserve more than a plain list.",
        cards: [
          {
            title: "Problem",
            text: "Property sites in Lagos can feel like classifieds. The photos are small and nothing helps you think about the money."
          },
          {
            title: "Goal",
            text: "Make browsing feel like a viewing and give buyers a simple way to look ahead."
          },
          {
            title: "Solution",
            text: "Big photos, a search box right in the hero, a video tour and a forecast you can play with."
          }
        ]
      },
      {
        kind: "style",
        label: "Fonts and colours",
        heading: "Black, gold and a serif.",
        text: "Playfair Display sets the mood in the headings. Roboto handles the small details like beds, baths and addresses.",
        font: {
          name: "Playfair Display",
          sample: "Build your future.",
          weights: [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700]
          ]
        },
        colors: [
          { name: "Black", hex: "#0a0a0a" },
          { name: "Charcoal", hex: "#1a1a1a" },
          { name: "Gold", hex: "#c5a059" },
          { name: "Paper", hex: "#f9f8f6" },
          { name: "White", hex: "#ffffff" }
        ]
      },
      {
        kind: "parts",
        label: "Inside the page",
        heading: "Search, look around, then do the maths.",
        text: "The homes, prices and numbers are sample content.",
        items: [
          {
            image: {
              src: "/image/cs-aruna-hero.png",
              alt: "Hero with a search box for location, type and price",
              width: 2160,
              height: 1390
            },
            title: "Search first",
            text: "Buy, rent or sell, then location, type and price. It sits over the hero so you don't have to look for it.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-aruna-listings.png",
              alt: "Grid of six property cards",
              width: 1860,
              height: 1360
            },
            title: "The homes",
            text: "Every card has the price, the area and the basics under a large photo."
          },
          {
            image: {
              src: "/image/cs-aruna-forecast.png",
              alt: "Investment forecast with two sliders",
              width: 1390,
              height: 760
            },
            title: "The forecast",
            text: "Move the two sliders for value and years and the future value updates right away. It assumes 10% growth a year."
          },
          {
            image: {
              src: "/image/cs-aruna-tour.png",
              alt: "Video tour next to the amenities",
              width: 1980,
              height: 740
            },
            title: "The tour",
            text: "A video from above shows the estate, with a button to pause it.",
            wide: true
          }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The full page on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "acetekh.github.io/aruna-estate",
        desktop: { src: "/image/cs-aruna-desktop-long.png", alt: "Aruna on a laptop", width: 1800, height: 9704 },
        phone: { src: "/image/cs-aruna-phone-long.png", alt: "Aruna on a phone", width: 585, height: 12280 }
      }
    ]
  }
};

export default aruna;
