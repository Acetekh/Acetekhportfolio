// Copy kept verbatim from the legacy page, including its known mismatches between the
// card and the "Read more" modal (e.g. Vivian's card opens "Olivia Martinez").
// These get fixed in the content pass, not in the port.

export type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  alt: string;
  /** Text shown (clamped) on the card */
  text: string;
  /** What the "Read more" modal shows */
  modal: { name: string; role: string; avatar: string; message: string };
};

export const rowOne: Testimonial[] = [
  {
    name: "Harrison",
    role: "UI/UX Designer",
    avatar: "/image/male.png",
    alt: "Harrison",
    text: "I’ve had the opportunity to see Bobby Philip Clement’s work as both a Frontend Engineer and UI/UX Designer, and one thing that stands out is his ability to bridge design and development seamlessly. He creates interfaces that are not only visually appealing but also intuitive, responsive, and user-focused. Bobby has a strong eye for detail, communicates ideas clearly, and approaches every project with professionalism and a problem solving mindset. Whether he’s designing user experiences in Figma or bringing them to life with clean, maintainable frontend code, he consistently delivers high quality results. I would confidently recommend Bobby to any team or organization looking for someone who combines technical expertise with a deep understanding of user-centered design. He’s a valuable asset to any product team.",
    modal: {
      name: "Harrison",
      role: "UI/UX Designer",
      avatar: "/image/male.png",
      message:
        "I’ve had the opportunity to see Bobby Philip Clement’s work as both a Frontend Engineer and UI/UX Designer, and one thing that stands out is his ability to bridge design and development seamlessly. He creates interfaces that are not only visually appealing but also intuitive, responsive, and user-focused.\n\nBobby has a strong eye for detail, communicates ideas clearly, and approaches every project with professionalism and a problem solving mindset. Whether he’s designing user experiences in Figma or bringing them to life with clean, maintainable frontend code, he consistently delivers high quality results.\n\nI would confidently recommend Bobby to any team or organization looking for someone who combines technical expertise with a deep understanding of user-centered design. He’s a valuable asset to any product team.",
    },
  },
  {
    name: "Samuel",
    role: "Frontend Engineer",
    avatar: "/image/male1.png",
    alt: "Samuel",
    text: "I really like how clean and intentional your layouts feel. The typography choices show a strong sense of hierarchy, and the way you balance white space makes the content feel really approachable. Also, your project case studies tell a clear story, which makes it easy to see your thinking process. That’s a big plus.",
    modal: {
      name: "Samuel",
      role: "Frontend Engineer, Shopify",
      avatar: "/image/male1.png",
      message:
        "I really like how clean and intentional your layouts feel. The typography choices show a strong sense of hierarchy, and the way you balance white space makes the content feel really approachable. Also, your project case studies tell a clear story, which makes it easy to see your thinking process. That’s a big plus.",
    },
  },
  {
    name: "Vanessa",
    role: "UI/UX Designer",
    avatar: "/image/female.png",
    alt: "Vanessa",
    text: "Working with Philip was an absolute pleasure. From start to finish, he was professional, reliable, and incredibly easy to communicate with. He paid close attention to detail, delivered exactly what was promised, and went above and beyond to ensure everything turned out perfectly. His dedication, patience, and positive attitude made the entire experience smooth and enjoyable. I truly appreciate his hard work and would confidently recommend Philip to anyone looking for someone dependable and excellent at what he does. Thank you, Philip, for such an outstanding experience!",
    modal: {
      name: "Vanessa",
      role: "UI/UX Designer",
      avatar: "/image/female.png",
      message:
        "Working with Philip was an absolute pleasure. From start to finish, he was professional, reliable, and incredibly easy to communicate with. He paid close attention to detail, delivered exactly what was promised, and went above and beyond to ensure everything turned out perfectly. His dedication, patience, and positive attitude made the entire experience smooth and enjoyable. I truly appreciate his hard work and would confidently recommend Philip to anyone looking for someone dependable and excellent at what he does. Thank you, Philip, for such an outstanding experience!.",
    },
  },
  {
    name: "Obi",
    role: "Java Developer",
    avatar: "/image/male2.png",
    alt: "Obi",
    text: "Phillip during the sustainability project demonstrated exemplary leadership, integrity, and initiative. Additionally, he was communicative, reliable to his role and organized with relevant files and resources.",
    modal: {
      name: "Obi",
      role: "Java Engineer",
      avatar: "/image/male2.png",
      message:
        "Phillip during the sustainability project demonstrated exemplary leadership, integrity, and initiative. Additionally, he was communicative, reliable to his role and organized with relevant files and resources.",
    },
  },
];

export const rowTwo: Testimonial[] = [
  {
    name: "Vivian ",
    role: "Marketing",
    avatar: "/image/female1.png",
    alt: "Olivia",
    text: "His work is clean, modern, and well presented he makes sure everything is well planned and doesn't ignore any details.",
    modal: {
      name: "Olivia Martinez",
      role: "Creative Dev, Webflow",
      avatar: "/image/female1.png",
      message:
        "His work is clean, modern, and polished. He consistently delivers mobile & web interfaces that feel intuitive and well-crafted.",
    },
  },
  {
    name: "Felix",
    role: "Software / Gym coach",
    avatar: "/image/male.png",
    alt: "Felic",
    text: "As a developer myself, I look up to Phillip for several reasons. What sets him apart though, is that he doesn’t stop at the UI/UX part of development, He’s equally strong in frontend development. He builds interfaces with React.js that feel clean and he also has a real eye for how users actually experience the product. Underneath the React sits solid fundamentals in HTML, well organized CSS, and modern JavaScript that doesn’t fight the framework. He’s the kind of engineer who makes the people around him better simply by how he approaches problems. Reliable friend, skilled practitioner, and also considering the fact we both studied at the same varsity Phillip is someone whose example I actively try to learn from. If you’re looking for someone who cares deeply about the interface people actually use, he’s that person.",
    modal: {
      name: "Felic",
      role: "Software / Gym coach",
      avatar: "/image/male.png",
      message:
        "As a developer myself, I look up to Phillip for several reasons. What sets him apart though, is that he doesn’t stop at the UI/UX part of development, He’s equally strong in frontend development. He builds interfaces with React.js that feel clean and he also has a real eye for how users actually experience the product.\n\nUnderneath the React sits solid fundamentals in HTML, well organized CSS, and modern JavaScript that doesn’t fight the framework. He’s the kind of engineer who makes the people around him better simply by how he approaches problems.\n\nReliable friend, skilled practitioner, and also considering the fact we both studied at the same varsity Phillip is someone whose example I actively try to learn from. If you’re looking for someone who cares deeply about the interface people actually use, he’s that person.",
    },
  },
  {
    name: "Daniel",
    role: "Software Engineer",
    avatar: "/image/male2.png",
    alt: "Daniel",
    text: "Working with Philip has been an amazing experience. We’ve collaborated on several projects, and his professionalism, creativity, and technical expertise consistently stand out. Through Acetech, he delivers high-quality solutions with great attention to detail and always ensures projects are completed to an excellent standard. He’s reliable, easy to work with, and genuinely passionate about what he does. I highly recommend Philip and Acetech to anyone looking for exceptional web development services.",
    modal: {
      name: "Daniel",
      role: "Software Engineer",
      avatar: "/image/male2.png",
      message:
        "Working with Philip has been an amazing experience. We’ve collaborated on several projects, and his professionalism, creativity, and technical expertise consistently stand out. Through Acetech, he delivers high-quality solutions with great attention to detail and always ensures projects are completed to an excellent standard. He’s reliable, easy to work with, and genuinely passionate about what he does. I highly recommend Philip and Acetech to anyone looking for exceptional web development services.",
    },
  },
  {
    name: "Precious",
    role: "Backend Developer",
    avatar: "/image/male2.png",
    alt: "Precious",
    text: "I have had the pleasure of working alongside Philip on two major projects, and I can confidently say he is an exceptionally skilled developer. He possesses the technical depth and problem solving ability to tackle any challenge successfully. Beyond his technical expertise, he is a fantastic collaborator and an absolute pleasure to work with on any team.",
    modal: {
      name: "Precious",
      role: "Backend Developer",
      avatar: "/image/male2.png",
      message:
        "I have had the pleasure of working alongside Philip on two major projects, and I can confidently say he is an exceptionally skilled developer. He possesses the technical depth and problem solving ability to tackle any challenge successfully. Beyond his technical expertise, he is a fantastic collaborator and an absolute pleasure to work with on any team.",
    },
  },
];
