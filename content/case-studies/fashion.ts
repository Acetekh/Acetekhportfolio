import type { StoryStudy } from "./types";

const fashion: StoryStudy = {
  slug: "fashion",
  legacyFile: "case_study_fashion.html",
  seo: {
    title: "AWear Mobile Onboarding & Splash Experience Case Study | ACETEKH",
    description: "Mobile UI/UX case study for AWear: splash screens, progressive onboarding flow, and visual hierarchy for luxury fashion discovery.",
    ogTitle: "AWear Mobile Onboarding & Splash Screen Case Study | ACETEKH",
    ogImage: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy5_v4kkgy.png"
  },
  story: {
    panel: "#455a64",
    dark: "#13100f",
    ownBar: true,
    name: "AWear",
    line: "The first five screens of a fashion app, from the splash to the moment you start shopping.",
    art: {
      phones: [
        {
          src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337408/awearcasestudy1_b5l4ji.png",
          alt: "AWear splash screen"
        },
        {
          src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337408/awearcasestudy3_t8ujkb.png",
          alt: "Discover trending styles screen"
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
        heading: "Make people want the clothes before you show them a menu.",
        cards: [
          {
            title: "Problem",
            text: "Many shopping apps open on a busy grid. You see a hundred products before you know if the style is for you."
          },
          {
            title: "Goal",
            text: "Set the mood in a few seconds and explain the app without making anyone read much."
          },
          {
            title: "Solution",
            text: "Full screen photos, one short message on each screen and a way to skip."
          }
        ]
      },
      {
        kind: "flow",
        label: "The flow",
        heading: "Five screens, one idea on each.",
        screens: [
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337408/awearcasestudy1_b5l4ji.png",
              alt: "Splash screen with the AWear name"
            },
            title: "Splash",
            text: "The name on a glass label and nothing else."
          },
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337409/awearcasestudy2_irv4zp.png",
              alt: "Level up your style screen"
            },
            title: "Level up",
            text: "What the app is about."
          },
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337408/awearcasestudy3_t8ujkb.png",
              alt: "Discover trending styles screen"
            },
            title: "Discover",
            text: "What's new this season."
          },
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy4_toyqbj.png",
              alt: "Timeless looks and edge screen"
            },
            title: "Timeless",
            text: "Pieces that last longer than a trend."
          },
          {
            image: {
              src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337407/awearcasestudy5_v4kkgy.png",
              alt: "Build your wishlist screen"
            },
            title: "Wishlist",
            text: "Something to do once you're in."
          }
        ]
      },
      {
        kind: "closeup",
        label: "The components",
        heading: "The same glass card holds every message.",
        text: "The photo changes and the card stays still, so your eyes always know where to read.",
        phone: {
          src: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791337409/awearcasestudy2_irv4zp.png",
          alt: "Level up your style screen"
        },
        pop: { src: "/image/cs-awear-sheet.png", alt: "", width: 390, height: 235 },
        popCard: "low",
        cards: [
          { src: "/image/cs-awear-badge.png", alt: "AWear name on a glass label", width: 210, height: 140 },
          {
            src: "/image/cs-awear-steps.png",
            alt: "Four step dots and the next button",
            width: 310,
            height: 60
          }
        ],
        notes: [
          {
            title: "Glass label",
            text: "The blur lets the coat show through, so the logo feels part of the photo."
          },
          { title: "Progress", text: "Four dots joined by a line show how much is left." },
          { title: "Skip", text: "Always in the top corner for people who just want to shop." },
          { title: "One button", text: "The round arrow sits on the right, close to your thumb." }
        ]
      },
      {
        kind: "style",
        label: "Colours",
        heading: "The photos bring the colour.",
        text: "White text, dark glass and a single slate blue for the button.",
        colors: [
          { name: "Dark", hex: "#13100f" },
          { name: "Slate", hex: "#455a64" },
          { name: "Stone", hex: "#b1b1ae" },
          { name: "White", hex: "#ffffff" }
        ]
      }
    ]
  }
};

export default fashion;
