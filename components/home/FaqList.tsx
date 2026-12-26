"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import Reveal from "@/components/Reveal";

const faqs = [
  {
    q: "What services do you offer?",
    a: "I specialize in custom frontend development, mobile application development using Flutter & Dart, and modern UI/UX design. I turn Figma concepts into performant, production-ready applications.",
  },
  {
    q: "What tools and stack do you use?",
    a: "For web development, I work with clean HTML, CSS, JavaScript, and Tailwind CSS. For cross-platform mobile engineering, I build with Flutter & Dart, backed by MySQL, PostgreSQL, or MongoDB setups.",
  },
  {
    q: "How long does a project usually take?",
    a: "Timelines vary based on scope. Simple single-page interfaces or landing pages take around 1–2 weeks, while full cross-platform applications or detailed UI systems take 3–5 weeks.",
  },
  {
    q: "Are you available for freelance projects?",
    a: "Yes! I'm open to freelance gigs, contract roles, and frontend/UI design collaborations. Send over your project concept and requirements to get started.",
  },
  {
    q: "Will my project work on both web and mobile?",
    a: "Absolutely. Every interface I build is 100% responsive by default. Whether I am structuring a web application with React and Tailwind CSS or building a cross-platform mobile app using Flutter, I ensure your product looks and functions flawlessly across all screen sizes and devices.",
  },
  {
    q: "Do you handle both the design and the front-end development?",
    a: "Yes. I specialize in the complete visual and interactive pipeline. I can map out user flows and design high fidelity interfaces in Figma, then personally translate those designs into lightning fast, production ready code using React or Flutter. This hybrid approach eliminates the standard hand off friction between design and engineering teams, ensuring the final build matches the original vision perfectly while significantly reducing development time.",
  },
];

/** Staggered accordion: one item open at a time, alternating left/right on lg. */
export default function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="lg:col-span-7 flex flex-col gap-4">
      {faqs.map((f, i) => {
        const open = openIndex === i;
        return (
          <Reveal
            key={f.q}
            delay={(i % 8) * 90}
            className={`faq-item group lg:w-[88%] ${i % 2 === 0 ? "lg:self-start" : "lg:self-end"} bg-[#0f0f11]/70 backdrop-blur-md border border-white/10 hover:border-neutral-500 rounded-2xl transition-all duration-300 ${open ? "active" : ""}`}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : i)}
              data-hint-label="FAQ"
              data-hint="Click to expand this answer"
              className="w-full flex items-center justify-between p-5 sm:px-6 sm:py-4 text-left focus:outline-hidden cursor-pointer"
            >
              <span className="text-white font-medium text-sm sm:text-base pr-4">{f.q}</span>
              <Icon
                icon="lucide:chevron-down"
                className="faq-chevron text-neutral-400 group-hover:text-white transition-transform duration-300 text-xl shrink-0"
              />
            </button>
            <div className="faq-answer px-5 sm:px-6 text-neutral-400 text-xs leading-relaxed sm:text-sm/5">
              <p className="pb-5 pt-1">{f.a}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
