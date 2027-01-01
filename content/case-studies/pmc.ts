import type { StoryStudy } from "./types";

const pmc: StoryStudy = {
  slug: "pmc",
  legacyFile: "case_study_pmc.html",
  seo: {
    title: "PMC | Medical Center Appointment System",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  quote: {
    meta: ["Feedback", "Verified Project"],
    text: "Project was really demanding but well managed clear enough and the team was able to deliver a good product within the time frame.",
    author: "Team Review",
    role: "Aptech Group Evaluation",
    label: "What the team said"
  },
  story: {
    panel: "linear-gradient(150deg, #1966b4, #0e7490)",
    dark: "#052234",
    name: "PMC",
    line: "A hospital website where patients can book, check and cancel an appointment. I led a team of three to build it at Aptech.",
    liveUrl: "https://acetekh.github.io/pmc/",
    art: {
      laptop: { src: "/image/cs-pmc-desktop-top.png", alt: "PMC home page on a laptop" }
    },
    facts: [
      { label: "Project", value: "Aptech group project" },
      { label: "My role", value: "Team Lead and Frontend Developer" },
      { label: "Time", value: "1 month" },
      { label: "Year", value: "2025" }
    ],
    tools: [
      { icon: "simple-icons:react", name: "React" },
      { icon: "simple-icons:vite", name: "Vite" },
      { icon: "simple-icons:reactrouter", name: "React Router" },
      { icon: "simple-icons:tailwindcss", name: "Tailwind CSS" }
    ],
    result: {
      title: "Finished and presented within the month.",
      text: "Three students built a booking site that works from start to finish."
    },
    sections: [
      {
        kind: "brief",
        label: "The brief",
        heading: "Booking a doctor shouldn't need a phone call.",
        cards: [
          {
            title: "Problem",
            text: "Appointments often mean paperwork or waiting on the phone, and it's hard to check what you booked."
          },
          {
            title: "Goal",
            text: "Let patients do all of it on the site, and share the work fairly between three students."
          },
          {
            title: "Solution",
            text: "One short form to book and one page with every appointment, where you can also cancel."
          }
        ]
      },
      {
        kind: "parts",
        label: "The booking",
        heading: "Book it, see it, cancel it.",
        text: "Appointments are saved in the browser, so they're still there when you come back.",
        items: [
          {
            image: {
              src: "/image/cs-pmc-form.png",
              alt: "Appointment form filled in with sample details",
              width: 1660,
              height: 800
            },
            title: "Book",
            text: "Name, email, phone, a date and a note. Fields turn red or green so you know what's missing.",
            wide: true
          },
          {
            image: {
              src: "/image/cs-pmc-list.png",
              alt: "Page with three sample appointments and delete buttons",
              width: 1690,
              height: 630
            },
            title: "Check and cancel",
            text: "Every booking becomes a card with the time and the note, and a delete button in the corner.",
            wide: true
          }
        ]
      },
      {
        kind: "steps",
        label: "The team",
        heading: "Three people, one month.",
        items: [
          {
            when: "Plan",
            title: "Split the work",
            text: "I broke the site into parts and shared them out between the three of us."
          },
          {
            when: "Build",
            title: "Put it together",
            text: "We built the pages as React components and I brought them into one app."
          },
          { when: "Present", title: "Hand it in", text: "We finished in time and presented it at Aptech." }
        ]
      },
      {
        kind: "parts",
        label: "The rest of the site",
        heading: "Everything a patient looks for first.",
        items: [
          {
            image: {
              src: "/image/cs-pmc-services.png",
              alt: "Six medical departments as cards",
              width: 2100,
              height: 920
            },
            title: "Departments",
            text: "Eye care, cardiology, dental, surgery and more, each with a short note."
          },
          {
            image: {
              src: "/image/cs-pmc-doctors.png",
              alt: "Four doctors with their specialties",
              width: 2160,
              height: 800
            },
            title: "Doctors",
            text: "Faces, names and what they specialise in."
          },
          {
            image: {
              src: "/image/cs-pmc-app.png",
              alt: "Section that shows a mobile app",
              width: 1900,
              height: 700
            },
            title: "A look at an app",
            text: "The home page also shows how PMC could work as a phone app.",
            wide: true
          }
        ]
      },
      {
        kind: "style",
        label: "Colours",
        heading: "Blues you'd expect from a clinic.",
        text: "Dark blue for the bars at the top and bottom, a brighter one for headings and a cyan to blue blend on the buttons.",
        colors: [
          { name: "Deep blue", hex: "#052234" },
          { name: "Blue", hex: "#1966b4" },
          { name: "Bright", hex: "#1c75d0" },
          { name: "White", hex: "#ffffff" }
        ]
      },
      {
        kind: "screens",
        label: "The screens",
        heading: "The full page on a laptop and a phone.",
        text: "Keep scrolling and the pages scroll with you.",
        address: "acetekh.github.io/pmc",
        desktop: { src: "/image/cs-pmc-desktop-long.png", alt: "PMC on a laptop", width: 1800, height: 8398 },
        phone: { src: "/image/cs-pmc-phone-long.png", alt: "PMC on a phone", width: 585, height: 12280 }
      }
    ]
  }
};

export default pmc;
