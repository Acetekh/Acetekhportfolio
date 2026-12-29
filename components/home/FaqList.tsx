"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@iconify/react";
import FaqHand from "./FaqHand";
import { emitFaq, onFaq } from "./faq-bus";
import { faqs } from "./faq-data";

// Tilt each card leaves the hand with (deg). Literal list so it looks hand placed, not random.
const TILTS = [-9, 7, -5, 10, -7, 6, -10, 8, -6, 9];

/**
 * Accordion where the hand drops each question card into place when the section scrolls in.
 *
 * States on the root via data-faq (set from JS so the list is fully visible without it):
 *   (none)  static list, used for reduced motion or before hydration
 *   armed   hand off screen, cards hidden
 *   drop    hand slides in, cards fall from the pinch point one by one (styles in home.css)
 */
export default function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const pinchRef = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  // Tell the 3D pile which question is open, and open a question when its object is tapped
  useEffect(() => emitFaq({ type: "open", i: openIndex }), [openIndex]);
  useEffect(() => onFaq((e) => e.type === "select" && setOpenIndex(e.i)), []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || done.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.dataset.faq = "armed";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        // offsetLeft/offsetTop ignore transforms, so these are the resting positions
        // even while the hand and cards are still parked off screen.
        // Every card leaves from the pinch between thumb and middle finger.
        const hand = handRef.current;
        const pinch = pinchRef.current;
        if (hand && pinch) {
          const x = hand.offsetLeft + pinch.offsetLeft;
          const y = hand.offsetTop + pinch.offsetTop;
          root.querySelectorAll<HTMLElement>(".faq-card").forEach((card) => {
            card.style.setProperty("--fx", `${x - (card.offsetLeft + card.offsetWidth / 2)}px`);
            card.style.setProperty("--fy", `${y - (card.offsetTop + card.offsetHeight / 2)}px`);
          });
        }

        root.dataset.faq = "drop";
        done.current = true;
      },
      // Fire once the top of the list is about a third up the screen, so on phones
      // the drop happens where people are actually looking.
      { threshold: 0, rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      if (!done.current) delete root.dataset.faq;
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="faq-drop lg:col-span-6 relative lg:static flex flex-col gap-4 pt-[calc(72vw*0.943_+_20px)] sm:pt-[calc(52vw*0.943_+_20px)] lg:pt-[calc(min(48vw,760px)*0.743_-_56px)]"
      style={{ "--n": faqs.length } as CSSProperties}
    >
      {/* Hand: outer slides in, middle dips once per dropped card, inner floats idle.
          Pinned to the right edge of the screen (not the content column). On desktop the list is
          position:static so the hand sits against the top of the section; on phones it sits above the list. */}
      <div
        ref={handRef}
        className="faq-hand absolute -top-4 lg:top-[calc(min(48vw,760px)*-0.2)] right-[calc((100%_-_100vw)/2)] w-[72vw] sm:w-[52vw] lg:w-[min(48vw,760px)] pointer-events-none"
      >
        <div className="faq-hand-dip">
          <div className="faq-hand-float">
            <FaqHand />
          </div>
        </div>
        <span ref={pinchRef} className="faq-hand-pinch absolute left-[38.7%] top-[74.2%] size-0" />
      </div>

      {faqs.map((f, i) => {
        const open = openIndex === i;
        return (
          <div
            key={f.q}
            style={{ "--i": i, "--r": `${TILTS[i % TILTS.length]}deg` } as CSSProperties}
            // The hand lets go when the fall starts; the pile object lands about when the card does
            onAnimationStart={(e) => {
              if (e.animationName === "faq-fall") setTimeout(() => emitFaq({ type: "drop", i }), 700);
            }}
            className={`faq-card faq-item group lg:w-[88%] ${i % 2 === 0 ? "lg:self-start" : "lg:self-end"} bg-[#0f0f11]/70 backdrop-blur-md border border-white/10 hover:border-neutral-500 rounded-2xl transition-colors duration-300 ${open ? "active" : ""}`}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : i)}
              data-hint-label="FAQ"
              data-hint="Tap a question to see the answer"
              className="w-full flex items-center justify-between p-5 sm:px-6 sm:py-4 text-left focus:outline-hidden cursor-pointer"
            >
              <span className="text-white font-medium text-sm sm:text-base pr-4">{f.q}</span>
              <Icon
                icon="lucide:chevron-down"
                className="faq-chevron text-neutral-400 group-hover:text-white transition-transform duration-300 text-xl shrink-0"
              />
            </button>
            <div className="faq-answer px-5 sm:px-6 text-neutral-400 text-xs leading-relaxed sm:text-sm/5">
              <div>
                <p className="pb-5 pt-1">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
