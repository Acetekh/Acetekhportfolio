"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import type { ClientStory } from "./client-stories";

// The active story sits in the middle as a full card. The others wait at the sides as
// slim image strips, and the image morphs between the two shapes when you switch.
export default function ClientStories({ stories }: { stories: ClientStory[] }) {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const n = stories.length;
  const go = (i: number) => setActive((i + n) % n);

  // -1 is the strip on the left, 1 on the right, 0 is the card
  const slot = (i: number) => {
    const d = (i - active + n) % n;
    return d === 0 ? 0 : d === 1 ? 1 : -1;
  };

  return (
    <div
      className="client-stories"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="client-stage">
        {stories.map((s, i) => {
          const pos = slot(i);
          const on = pos === 0;
          return (
            <article
              key={s.slug}
              className="client-card"
              data-pos={pos}
              aria-hidden={!on}
              style={{ "--pos": pos } as CSSProperties}
            >
              {!on && (
                <button
                  type="button"
                  className="absolute inset-0 z-20 cursor-pointer"
                  onClick={() => go(i)}
                  aria-label={`Show ${s.name}'s story`}
                  data-hint={`Read what ${s.name} said`}
                />
              )}

              <div className="client-text">
                <p className="text-2xl sm:text-3xl lg:text-2xl font-bold tracking-tight leading-tight">{s.outcome}</p>
                <div>
                  <blockquote className="text-base sm:text-lg lg:text-base leading-relaxed text-[#17171c]/85">
                    &ldquo;{s.quote}&rdquo;
                  </blockquote>
                  <div className="flex flex-wrap items-center gap-2 mt-5">
                    <span className="client-chip">{s.name}</span>
                    <span className="client-chip">{s.role}</span>
                  </div>
                  <Link
                    href={`/projects/${s.slug}`}
                    tabIndex={on ? 0 : -1}
                    className="inline-flex items-center gap-1 mt-5 text-sm font-semibold text-brand hover:underline"
                  >
                    Read the case study <Icon icon="lucide:arrow-up-right" />
                  </Link>
                </div>
              </div>

              <div className="client-image">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 860px, 100vw" className="object-cover object-top" />
              </div>
            </article>
          );
        })}

        {/* the notch cut into the bottom of the card, the dots live in it */}
        <div className="notch client-notch">
          {stories.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${s.name}'s story`}
              aria-current={i === active}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${i === active ? "w-7 bg-white" : "w-2 bg-white/30 hover:bg-white/60"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
