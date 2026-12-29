/** FAQ content shared by the question list and the 3D pile. Order matters: index i links question i to its object. */
export type Faq = {
  q: string;
  a: string;
  /** What the pile's monitor types when this question is open (two short lines) */
  say: string;
};

/** What the monitor types when no question is open */
export const idleSay = "ask me\nanything";

export const faqs: Faq[] = [
  {
    q: "How do we work together?",
    a: "We start with a call so I understand what you need. I send you a scope and timeline, design it in Figma and then build it with you checking in along the way. When you're happy I hand everything over.",
    say: "we plan it.\nI build it.",
  },
  {
    q: "How long does a project take?",
    a: "A landing page usually takes one to two weeks. A full app or MVP is more like four to eight weeks. It really depends on how much we're building.",
    say: "depends on\nthe scope",
  },
  {
    q: "What do you need from me to get started?",
    a: "Tell me what you want to build and who it's for. Send over any brand files or designs you already have and let me know who I should talk to for feedback.",
    say: "just tell me\nyour idea",
  },
  {
    q: "Can you do both the design and the code?",
    a: "Yes, and that's where I'm most useful. Because I design it and build it myself nothing gets lost in between and the final product looks the way we planned it.",
    say: "I draw it.\nI build it.",
  },
  {
    q: "Can you join an existing team or codebase?",
    a: "Yes. I'm used to working inside other people's code and fitting into how a team already works.",
    say: "happy to\njoin in",
  },
  {
    q: "How much do you charge?",
    a: "It depends on the project. Some work makes more sense as a fixed price and some is better hourly. Tell me what you have in mind and I'll give you an honest quote.",
    say: "honest\nquotes only",
  },
  {
    q: "Are you open to new work?",
    a: "Yes. I take on freelance projects and contracts and I'm open to full time roles too. Send me a message and tell me what you're working on.",
    say: "yes, I'm\navailable :)",
  },
];
