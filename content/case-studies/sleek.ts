import type { StoryStudy } from "./types";

const sleek: StoryStudy = {
  slug: "sleek",
  legacyFile: "case_study_sleek.html",
  seo: {
    title: "SLEEK Luxury Fragrance Platform Case Study | ACETEKH",
    description: "A luxury unisex perfume e-commerce web concept designed for high longevity, sillage storytelling, and interactive olfactory navigation.",
    ogTitle: "SLEEK Luxury Perfume E-Commerce Case Study by ACETEKH",
    ogImage: "https://res.cloudinary.com/dvcuxyh99/image/upload/v1791333711/casestudy2_pljlg6.png"
  },
  story: {
    panel: "#8e6b87",
    dark: "#070707",
    name: "Sleek",
    line: "A perfume shop concept that helps you understand a scent you can't smell through a screen.",
    art: {
      laptop: { src: "/image/cs-sleek-hero.png", alt: "Sleek home page on a laptop" }
    },
    floats: [
      { src: "/image/cs-sleek-bottle.png", alt: "", width: 466, height: 606 }
    ],
    facts: [
      { label: "Project", value: "Personal concept" },
      { label: "My role", value: "UI/UX Designer" },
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
        heading: "You can't smell a website.",
        cards: [
          {
            title: "Problem",
            text: "Online, most perfumes come down to a bottle, a price and a few big words. It's hard to know what you're buying."
          },
          { title: "Goal", text: "Give people enough to imagine the scent and feel safe ordering it." },
          {
            title: "Solution",
            text: "A dark, slow first screen, scent families you can browse and product pages that break the perfume into its notes."
          }
        ]
      },
      {
        kind: "steps",
        label: "The approach",
        heading: "I worked from the feeling to the facts.",
        items: [
          {
            when: "Mood",
            title: "Set the tone",
            text: "One close photo and a short line before anything else."
          },
          {
            when: "Trust",
            title: "Answer the worries",
            text: "Delivery, payment, tracking and returns come right after."
          },
          {
            when: "Scent",
            title: "Narrow it down",
            text: "Four families, so you can start from what you like."
          },
          {
            when: "Choice",
            title: "Show the notes",
            text: "The product page tells you what you'll smell first and what stays."
          }
        ]
      },
      {
        kind: "parts",
        label: "The screens",
        heading: "From a mood to a bottle.",
        text: "The brands and prices are only there to fill the design.",
        items: [
          {
            image: {
              src: "/image/cs-sleek-product.png",
              alt: "Product page with notes, size and add to cart",
              width: 2420,
              height: 1010
            },
            title: "The product page",
            text: "Top, heart and base notes sit right under the description, then the size and the button.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-sleek-families.png",
              alt: "Four cards for scent families",
              width: 2600,
              height: 1140
            },
            title: "Scent families",
            text: "Floral, woody oud, fresh citrus and night. Each one has an icon and a single line."
          },
          {
            image: {
              src: "/image/cs-sleek-story.png",
              alt: "Brand story next to a photo of a bottle",
              width: 2660,
              height: 920
            },
            title: "The story",
            text: "A short text beside one dark photo, for people who want to know more."
          },
          {
            image: {
              src: "/image/cs-sleek-promises.png",
              alt: "Four cards about delivery, payment, tracking and returns",
              width: 2660,
              height: 446
            },
            title: "The promises",
            text: "Four cards in a row, with the first one filled in so your eye has a place to start.",
            wide: true
          }
        ]
      },
      {
        kind: "style",
        label: "Colours",
        heading: "Mulberry on black and white.",
        text: "The purple only shows up on buttons, icons and the scent notes.",
        colors: [
          { name: "Black", hex: "#070707" },
          { name: "Mulberry", hex: "#8e6b87" },
          { name: "Cards", hex: "#f9f9f9" },
          { name: "White", hex: "#ffffff" }
        ]
      }
    ]
  }
};

export default sleek;
