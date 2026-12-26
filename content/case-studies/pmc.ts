import type { CaseStudy } from "./types";

// Ported 1:1 from legacy/case_study_pmc.html
const pmc: CaseStudy = {
  slug: "pmc",
  legacyFile: "case_study_pmc.html",
  seo: {
    title: "PMC — Medical Center Appointment System",
    description: "Portfolio of Philip Clement, showcasing frontend development projects, UI/UX design case studies, and web applications."
  },
  look: {
    mainOffset: "md",
    heroSpacing: "8",
    metaCard: "shadow",
    mockupPad: "6",
    beatsSpacing: "loose",
    beatLabel: "brand",
    lightboxClose: "neutral"
  },
  backLabel: "Back to project",
  hero: {
    title: "PMC Medical Center Patient Booking & Management System",
    intro: "A collaborative school group project led by a 3 person engineering team, designed to streamline hospital appointments with interactive booking, viewing, and cancellation workflows."
  },
  meta: [
    {
      label: "Client",
      value: "Aptech Group Project"
    },
    {
      label: "Role",
      value: "Team Lead & Frontend"
    },
    {
      label: "Duration",
      value: "1 month"
    },
    {
      label: "Year",
      value: "2025"
    }
  ],
  mockup: {
    kind: "cropped",
    image: {
      src: "/image/pmc.png",
      alt: "PMC Medical Center Overview"
    },
    crop: "690"
  },
  beats: [
    {
      label: "01 / Problem",
      heading: "Understanding the challenge",
      blocks: [
        {
          type: "p",
          text: "Hospital appointment systems often suffer from cumbersome paperwork, confusing navigation, and a lack of clear patient scheduling feedback. As the team lead for a 3 member group project, the objective was to architect a reliable medical web platform that empowers patients to easily book appointments, review scheduled times, and delete obsolete entries while maintaining a clean, trustworthy healthcare UI."
        },
        {
          type: "image",
          image: {
            src: "/image/pmc-booking.png",
            alt: "Patient Booking Interface"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "02 / Approach & Solution",
      heading: "Designing a seamless experience",
      blocks: [
        {
          type: "list",
          items: [
            {
              lead: "Team Leadership & Coordination:",
              text: "Directed task delegation and workflow integration across a 3-member student team to build out the front-end components and responsive layouts."
            },
            {
              lead: "Interactive Booking & Management:",
              text: "Implemented intuitive patient intake forms combined with robust state management to let users effortlessly view and delete scheduled appointments."
            },
            {
              lead: "Comprehensive Department Grid:",
              text: "Designed structured medical service directories covering specialized care divisions including Cardiology, Surgery, Neuroscience, and Pediatrics."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/pmc-services.png",
            alt: "Medical Services Departments"
          },
          size: "classic"
        }
      ]
    },
    {
      label: "03 / Result",
      heading: "Design solution & results",
      blocks: [
        {
          type: "list",
          items: [
            {
              text: "Successfully delivered a fully functional, highly responsive hospital web application featuring smooth booking workflows and efficient appointment deletion controls."
            },
            {
              text: "Demonstrated strong technical leadership, effective task coordination, and high-standard UI execution suitable for academic and professional presentation."
            }
          ]
        },
        {
          type: "image",
          image: {
            src: "/image/pmc-hero.png",
            alt: "Final Project Presentation"
          },
          size: "classic"
        }
      ]
    }
  ],
  quote: {
    meta: [
      "Feedback",
      "Verified Project"
    ],
    text: "\"Project was really demanding but well managed clear enough and the team was able to deliver a good product within the time frame.\"",
    author: "Team Review",
    role: "Aptech Group Evaluation"
  },
  next: {
    href: "/coming-soon",
    title: "Ujobme",
    image: {
      src: "/image/ujobme.png",
      alt: "Ujobme preview"
    }
  }
};

export default pmc;
