"use client";

import { useEffect, useRef } from "react";
import type { Pile } from "./faq-pile/pile";
import { emitFaq, onFaq } from "./faq-bus";
import { faqs, idleSay } from "./faq-data";

/**
 * Left side of the FAQ: a pile of 3D toys, one per question, that crash in as the hand drops each card.
 * three.js only loads when the section gets close, so it costs nothing on first load.
 *
 * Desktop: the list sits beside the pile, so each object lands when the hand lets go of its card.
 * Phones and tablets: the pile sits above the list (not on screen at the same time), so it builds itself
 * when it scrolls into view.
 */
export default function FaqPile() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const small = window.matchMedia("(max-width: 820px)").matches;

    let pile: Pile | null = null;
    let cancelled = false;
    const pending: number[] = [];
    const timers: ReturnType<typeof setTimeout>[] = [];
    let selfPlay: IntersectionObserver | null = null;

    // Hand drops that happen before the pile is ready are queued and replayed
    const offBus = onFaq((e) => {
      if (e.type === "drop" && wide) {
        if (pile) pile.drop(e.i);
        else pending.push(e.i);
      } else if (e.type === "open") {
        if (e.i === null) pile?.say(idleSay);
        else pile?.feature(e.i);
      }
    });

    const load = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        load.disconnect();
        const { makePile } = await import("./faq-pile/pile");
        if (cancelled) return;
        pile = await makePile(canvas, {
          small,
          calm,
          lines: faqs.map((f) => f.say),
          idle: idleSay,
          onSelect: (i) => emitFaq({ type: "select", i }),
        });
        if (cancelled) {
          pile.dispose();
          return;
        }
        pile.start();

        if (calm) {
          faqs.forEach((_, i) => pile!.drop(i));
          pile.settle();
          return;
        }
        if (wide) {
          // The pile holds these until its stands have landed, then lets them in one by one
          pending.splice(0).forEach((i) => pile!.drop(i));
          return;
        }
        selfPlay = new IntersectionObserver(
          ([e]) => {
            if (!e.isIntersecting) return;
            selfPlay?.disconnect();
            faqs.forEach((_, i) => timers.push(setTimeout(() => pile?.drop(i), 900 + i * 700)));
          },
          { threshold: 0.35 },
        );
        selfPlay.observe(canvas);
      },
      { rootMargin: "1200px 0px" },
    );
    load.observe(canvas);

    return () => {
      cancelled = true;
      load.disconnect();
      selfPlay?.disconnect();
      timers.forEach(clearTimeout);
      offBus();
      pile?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="A pile of colourful 3D toys: a retro monitor, keycaps with my tools, an alarm clock, a phone, a mobile, a pencil and a glass cursor"
      className="faq-pile absolute inset-0 w-full h-full block touch-pan-y"
    />
  );
}
