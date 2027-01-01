import type { StoryStudy } from "./types";

const plug: StoryStudy = {
  slug: "plug",
  legacyFile: "case_study_plug.html",
  seo: {
    title: "Plugonjersey",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  quote: {
    meta: [
      "Feedback",
      "Verified Project"
    ],
    text: "I contacted AceTekh with a clear vision for my sports apparel brand, and he delivered beyond my expectations. The attention to detail and the seamless integration of features made all the difference.",
    author: "Mr Austin",
    role: "Owner, Plugonjerseys"
  },
  story: {
    panel: "#2563eb",
    dark: "#0a0b0d",
    font: "space-grotesk",
    pitch: true,
    name: "Plugonjerseys",
    line: "An online jersey shop where every order lands in the owner's WhatsApp, already written out.",
    liveUrl: "https://www.plugonjerseys.com",
    art: {
      phones: [
        { src: "/image/cs-plug-phone-home.png", alt: "Plugonjerseys home page on a phone" },
        { src: "/image/cs-plug-phone-shop.png", alt: "Plugonjerseys shop page on a phone" }
      ]
    },
    floats: [
      { src: "/image/cs-plug-jersey-milan.png", alt: "", width: 472, height: 562 },
      { src: "/image/cs-plug-jersey-arsenal.png", alt: "", width: 519, height: 677 }
    ],
    facts: [
      { label: "Client", value: "Plugonjerseys" },
      { label: "My role", value: "Frontend Developer" },
      { label: "Time", value: "1 week" },
      { label: "Year", value: "2026" }
    ],
    tools: [
      { icon: "simple-icons:html5", name: "HTML" },
      { icon: "simple-icons:tailwindcss", name: "Tailwind CSS" },
      { icon: "simple-icons:javascript", name: "JavaScript" },
      { icon: "simple-icons:whatsapp", name: "WhatsApp" }
    ],
    result: {
      title: "Orders reach the owner ready to answer.",
      text: "The jerseys, sizes and total come in one WhatsApp message. The shop took a week to build."
    },
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "Liking a jersey and ordering it should feel like one step.",
        cards: [
          {
            title: "Problem",
            text: "Clothing shops lose people between the jersey they like and the order. The bag is slow, checkout is long and the chat with the seller happens somewhere else."
          },
          {
            title: "Goal",
            text: "A shop that looks as premium as the jerseys, loads well on a phone and takes people from browsing to ordering without getting in their way."
          },
          {
            title: "Solution",
            text: "A dark storefront with simple filters, sizes right on the product card and a bag that turns itself into a WhatsApp message."
          }
        ]
      },
      {
        kind: "style",
        label: "Fonts and colours",
        heading: "Dark like a stadium at night, with one bright blue.",
        text: "Space Grotesk runs through the whole shop. Almost everything else is black and grey, so the jerseys bring the colour.",
        font: {
          name: "Space Grotesk",
          sample: "Own the pitch. Rule the streets.",
          weights: [
            ["Regular", 400],
            ["Medium", 500],
            ["Bold", 700]
          ]
        },
        colors: [
          { name: "Background", hex: "#0a0a0a" },
          { name: "Cards", hex: "#171717" },
          { name: "Lines", hex: "#202226" },
          { name: "Soft text", hex: "#9aa3ae" },
          { name: "Accent", hex: "#3b82f6" },
          { name: "Text", hex: "#ffffff" }
        ]
      },
      {
        kind: "closeup",
        label: "The product card",
        heading: "Everything you need to pick a jersey is on the card.",
        text: "Nobody has to open a new page to find the price or choose a size.",
        phone: { src: "/image/cs-plug-phone-shop.png", alt: "Bayern Munich jersey in the shop on a phone" },
        pop: { src: "/image/cs-plug-jersey-bayern.png", alt: "", width: 684, height: 824 },
        cards: [
          { src: "/image/cs-plug-card-milan.png", alt: "AC Milan product card with sizes", width: 584, height: 1016 },
          { src: "/image/cs-plug-card-england.png", alt: "England product card with sizes", width: 584, height: 1016 }
        ],
        notes: [
          { title: "Big pictures", text: "One jersey per row on a phone, so you can see the crest and the fabric." },
          { title: "League and price", text: "Right under the picture, before you tap anything." },
          { title: "Bag count", text: "Stays at the top of the screen while you shop." },
          { title: "Sizes on the card", text: "Pick S to 2XL and it goes straight in the bag. A small note says it worked." }
        ]
      },
      {
        kind: "order",
        label: "The order",
        heading: "The bag writes the order for you.",
        text: "No account and no long form. The shop puts the jerseys, sizes and total into one message, and the customer only has to press send.",
        phone: { src: "/image/cs-plug-phone-bag.png", alt: "The bag with three jerseys in it" },
        summary: { src: "/image/cs-plug-summary.png", alt: "Order summary with the Order via WhatsApp button", width: 780, height: 622 },
        chat: {
          name: "Plugonjerseys",
          lines: [
            "Hi PLUGONJERSEYS! I'd like to place an order:",
            "• 1x Bayern Munich Jersey — Size L — ₦20000.00\n• 1x AC Milan Jersey — Size M — ₦20000.00\n• 1x Spurs Jersey — Size L — ₦20000.00",
            "Estimated Total: ₦60000.00\n(Delivery cost to be confirmed)"
          ]
        },
        steps: [
          { title: "Fill the bag", text: "It's saved in the browser, so it's still there if they leave and come back." },
          { title: "Check the total", text: "They can change how many they want or take something out." },
          { title: "Send it", text: "WhatsApp opens with the full order typed out, and the owner replies from there." }
        ]
      },
      {
        kind: "range",
        label: "The range",
        heading: "From this season's shirts to the old classics.",
        text: "Three filters and a retro switch get people to the right rail quickly.",
        items: [
          { src: "/image/cs-plug-jersey-barca.png", alt: "Barcelona jersey", width: 595, height: 736 },
          { src: "/image/cs-plug-jersey-japan.png", alt: "Japan jersey", width: 452, height: 598 },
          { src: "/image/cs-plug-jersey-bayern.png", alt: "Bayern Munich jersey", width: 684, height: 824 },
          { src: "/image/cs-plug-jersey-argentina.png", alt: "Argentina jersey", width: 528, height: 675 },
          { src: "/image/cs-plug-jersey-brazil.png", alt: "Brazil jersey", width: 453, height: 567 },
          { src: "/image/cs-plug-jersey-psg.png", alt: "PSG jersey", width: 496, height: 580 },
          { src: "/image/cs-plug-jersey-netherlands.png", alt: "Netherlands jersey", width: 583, height: 721 }
        ],
        groups: [
          { title: "Country", text: "National team shirts, home and away." },
          { title: "Club", text: "Home, away and third kits." },
          { title: "Training", text: "Tracksuits and warm-up kits." },
          { title: "Retro", text: "A switch of its own for the older designs." }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The same shop on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "plugonjerseys.com",
        desktop: { src: "/image/cs-plug-desktop-long.png", alt: "Plugonjerseys home page on a laptop", width: 2000, height: 3960 },
        phone: { src: "/image/cs-plug-phone-long.png", alt: "Plugonjerseys home page on a phone", width: 900, height: 10366 }
      }
    ]
  }
};

export default plug;
