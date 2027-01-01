import type { StoryStudy } from "./types";

const awh: StoryStudy = {
  slug: "awh",
  legacyFile: "case_study_awh.html",
  seo: {
    title: "AWH | Luxury Timepieces & WhatsApp Concierge",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  story: {
    panel: "#c18a63",
    panelInk: true,
    dark: "#09090b",
    screen: "#010101",
    font: "playfair",
    name: "AWH",
    line: "Authenticated Watch Hub sells luxury watches, and every sale starts with a WhatsApp chat.",
    liveUrl: "https://acetekh.github.io/authentic_watch_hub/",
    art: {
      phones: [
        { src: "/image/cs-awh-phone-top.png", alt: "AWH home page on a phone" },
        { src: "/image/cs-awh-product.png", alt: "A Rolex Datejust on its own page" }
      ]
    },
    floats: [
      { src: "/image/cs-awh-rolex.png", alt: "", width: 430, height: 780 },
      { src: "/image/cs-awh-cartier.png", alt: "", width: 400, height: 640 }
    ],
    facts: [
      { label: "Client", value: "AWH" },
      { label: "My role", value: "Frontend Developer" },
      { label: "Time", value: "2 weeks" },
      { label: "Year", value: "2026" }
    ],
    tools: [
      { icon: "simple-icons:html5", name: "HTML" },
      { icon: "simple-icons:tailwindcss", name: "Tailwind CSS" },
      { icon: "simple-icons:javascript", name: "JavaScript" },
      { icon: "simple-icons:whatsapp", name: "WhatsApp" }
    ],
    result: {
      title: "The chat starts with the watch already picked.",
      text: "Ordering from the new arrivals opens WhatsApp with the model and price typed in."
    },
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "Nobody spends thousands on a watch without talking to someone first.",
        cards: [
          {
            title: "Problem",
            text: "A normal checkout feels wrong at this price. Buyers want to ask questions and sellers want to know who they're dealing with."
          },
          {
            title: "Goal",
            text: "Show the watches beautifully and make it easy to start a conversation about the right one."
          },
          {
            title: "Solution",
            text: "A dark boutique with brand filters and buttons that open WhatsApp with the message already typed."
          }
        ]
      },
      {
        kind: "style",
        label: "Fonts and colours",
        heading: "Black velvet and a bit of copper.",
        text: "Playfair Display for the names, Roboto for the details. Copper marks prices and buttons, the watches do the rest.",
        font: {
          name: "Playfair Display",
          sample: "Elevate your time.",
          weights: [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700]
          ]
        },
        colors: [
          { name: "Black", hex: "#09090b" },
          { name: "Cards", hex: "#18181b" },
          { name: "Copper", hex: "#c18a63" },
          { name: "Soft text", hex: "#9ca3af" },
          { name: "White", hex: "#ffffff" }
        ]
      },
      {
        kind: "parts",
        label: "The shop",
        heading: "The watch is always the biggest thing on the screen.",
        items: [
          {
            image: {
              src: "/image/cs-awh-brands.png",
              alt: "Four large cards, one for each featured watch",
              width: 1960,
              height: 1200
            },
            title: "The window",
            text: "Four large cards for Rolex, Cartier, Franck Muller and Hublot, like a shop window.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-awh-arrivals.png",
              alt: "Row of new watches with prices",
              width: 1920,
              height: 980
            },
            title: "New arrivals",
            text: "A row you can drag. Point at a watch and the order button slides up."
          },
          {
            image: {
              src: "/image/cs-awh-shop.png",
              alt: "The collection with brand filters",
              width: 1890,
              height: 960
            },
            title: "The collection",
            text: "Filter by brand. Each watch opens its own page with photos and details."
          }
        ]
      },
      {
        kind: "order",
        label: "The order",
        heading: "One tap and the message is written.",
        text: "The model and price are already in the message, so the first reply can be about the watch.",
        phone: { src: "/image/cs-awh-phone-new.png", alt: "New arrivals on a phone, with a Hublot first" },
        chat: {
          name: "AWH",
          lines: [
            "Hello AWH! I am interested in purchasing the following timepiece:",
            "Model: Hublot Geneve Automatic\nPrice: $12,500",
            "Is this still available?"
          ]
        },
        steps: [
          { title: "Buy", text: "Ordering from the new arrivals sends the model and price." },
          { title: "Sell", text: "A link in the footer opens a chat about selling your own watch." },
          { title: "Find", text: "Another one asks them to look for a watch that isn't in the shop." }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The full page on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "acetekh.github.io/authentic_watch_hub",
        desktop: { src: "/image/cs-awh-desktop-long.png", alt: "AWH on a laptop", width: 1800, height: 4866 },
        phone: { src: "/image/cs-awh-phone-long.png", alt: "AWH on a phone", width: 585, height: 8451 }
      }
    ]
  }
};

export default awh;
