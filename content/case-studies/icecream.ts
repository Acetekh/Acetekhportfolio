import type { StoryStudy } from "./types";

const icecream: StoryStudy = {
  slug: "icecream",
  legacyFile: "case_study_icecream.html",
  seo: {
    title: "Icey Gourmet Gelato Ordering App Case Study | ACETEKH",
    description: "Mobile UI/UX case study for Icey: ordering flow, category filtering, portion sizing, and dark micro-navigation for artisan gelato."
  },
  story: {
    panel: "#c92a57",
    dark: "#1e2022",
    ownBar: true,
    name: "Icey",
    line: "An ice cream delivery app where you pick with your eyes first.",
    art: {
      phones: [
        {
          src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339987/Ox_Ice_cream_buzpky.png",
          alt: "Icey home screen"
        },
        {
          src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339903/icecasestudy4_fdywox.png",
          alt: "Choosing a size in Icey"
        }
      ]
    },
    facts: [
      { label: "Project", value: "Personal concept" },
      { label: "My role", value: "UI/UX Designer" },
      { label: "Platform", value: "iOS and Android" },
      { label: "Year", value: "2026" }
    ],
    tools: [
      { icon: "simple-icons:figma", name: "Figma" }
    ],
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "Nobody reads a list to choose ice cream.",
        cards: [
          {
            title: "Problem",
            text: "Food apps often show long lists with tiny photos. That doesn't work for something you crave because of how it looks."
          },
          { title: "Goal", text: "Let the pictures sell it and keep the order short." },
          {
            title: "Solution",
            text: "Large photos, round flavour buttons and a size picker that shows the scoop, then one big button."
          }
        ]
      },
      {
        kind: "flow",
        label: "The flow",
        heading: "From craving to cart in three steps.",
        screens: [
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339987/Ox_Ice_cream_buzpky.png",
              alt: "Home screen with a banner, categories and a featured flavour"
            },
            title: "Browse",
            text: "Offers on top, flavours under it and a big photo of today's favourite."
          },
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339905/icecasestudy3_a3eru3.png",
              alt: "Oreo gelato page with a list of flavours"
            },
            title: "Pick a flavour",
            text: "Time, toppings and delivery cost first, then every flavour with its price."
          },
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791339903/icecasestudy4_fdywox.png",
              alt: "Size picker with an add to cart button"
            },
            title: "Choose a size",
            text: "See the size, tap it and add it to the cart."
          }
        ]
      },
      {
        kind: "closeup",
        label: "The components",
        heading: "Small cards with everything you need to decide.",
        text: "Each one answers what it is, how long it takes and what it costs.",
        phone: {
          src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791340134/icecasestudy2_gp17hz.png",
          alt: "Icey home screen with another banner"
        },
        pop: { src: "/image/cs-icey-banner.png", alt: "", width: 336, height: 143 },
        popCard: "top",
        cards: [
          {
            src: "/image/cs-icey-card.png",
            alt: "Strawberry ice cream card with time and delivery cost",
            width: 330,
            height: 202
          },
          {
            src: "/image/cs-icey-sizes.png",
            alt: "Size picker with small, large and medium",
            width: 350,
            height: 170
          }
        ],
        notes: [
          { title: "Offer banner", text: "One offer at a time with its own order button." },
          { title: "Flavour card", text: "Time, toppings and delivery on the photo." },
          { title: "Cart", text: "Always in the top corner." },
          { title: "Size picker", text: "The size you choose grows, so you can see it's selected." }
        ]
      },
      {
        kind: "style",
        label: "Colours",
        heading: "Raspberry for anything you can tap.",
        text: "The background stays almost white and the dark bar at the bottom keeps the menu in reach.",
        colors: [
          { name: "Dark", hex: "#1e2022" },
          { name: "Raspberry", hex: "#c92a57" },
          { name: "Mint", hex: "#95c8a5" },
          { name: "Background", hex: "#f9fafb" }
        ]
      }
    ]
  }
};

export default icecream;
