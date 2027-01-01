"use client";

import Brackets from "@/components/Brackets";
import { bracketButton, bracketLabel } from "@/components/bracket-button";
import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import Folder, { FolderDefs } from "@/components/Folder";
import { glideTo as glideToY } from "@/lib/glide";

export type ShowcaseProject = {
  title: string;
  type: string;
  initials: string;
  logo?: string;
  image: string;
  frost: string;
  caseStudy: string;
  live: string;
  color: string;
};

// small ticks between two project names on the ruler
const STEPS = 8;

// glide so the list lands on project i
function glideToStep(track: HTMLElement, i: number, last: number, frame: { current: number }) {
  const run = track.offsetHeight - window.innerHeight;
  glideToY(track.getBoundingClientRect().top + window.scrollY + (run * i) / last, frame);
}

export default function WorkShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const last = Math.max(1, projects.length - 1);
  const ticks = Array.from({ length: last * STEPS + 1 }, (_, k) => k);
  const glide = useRef(0);

  const glideTo = (i: number) => {
    if (trackRef.current) glideToStep(trackRef.current, i, last, glide);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...track.querySelectorAll<HTMLElement>(".show-card")];
    const infos = [...track.querySelectorAll<HTMLElement>(".show-info")];
    const names = [...track.querySelectorAll<HTMLElement>(".show-name")];
    const marks = [...track.querySelectorAll<HTMLElement>(".show-tick")];
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = track.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      // f is how far through the list we are, 1.5 means halfway from the second to the third
      const f = calm ? Math.round(p * last) : p * last;

      cards.forEach((card, i) => {
        const d = Math.max(-1.4, Math.min(1.4, i - f));
        card.style.setProperty("--d", String(d));
        card.style.setProperty("--a", String(Math.abs(d)));
        card.style.zIndex = String(Math.round(10 - Math.abs(d) * 5));
        card.style.opacity = calm && i !== f ? "0" : "1";
        card.inert = Math.abs(i - f) > 0.5;
      });
      infos.forEach((info, i) => {
        const d = i - f;
        info.style.opacity = String(Math.max(0, 1 - Math.abs(d) * 2.5));
        info.style.transform = `translateY(${d * -28}px)`;
        info.inert = Math.abs(d) > 0.5;
      });
      names.forEach((name, i) => {
        name.style.setProperty("--n", String(Math.max(0, 1 - Math.abs(i - f) * 1.5)));
        name.classList.toggle("is-on", Math.round(f) === i);
      });
      marks.forEach((mark, k) => {
        mark.style.setProperty("--n", String(Math.max(0, 1 - Math.abs(k / STEPS - f) * 1.6)));
      });
      track.style.setProperty("--at", String(f / last));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glide.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [last]);

  return (
    <div ref={trackRef} className="show-track" style={{ "--count": projects.length } as CSSProperties}>
      <FolderDefs />

      <div className="show-pin">
        <div className="show-ruler">
          {ticks.map((k) => (
            <span
              key={k}
              aria-hidden
              className={`show-tick${k % STEPS === 0 ? " major" : ""}`}
              style={{ "--t": k / (last * STEPS) } as CSSProperties}
            />
          ))}
          <span className="show-head" aria-hidden />
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              className="show-name"
              style={{ "--t": i / last } as CSSProperties}
              onClick={() => glideTo(i)}
              data-hint-label="Jump"
              data-hint={`Scroll to ${p.title}`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="show-stage">
          {projects.map((p) => (
            <div key={p.title} className="show-card">
              <Folder {...p} href={p.caseStudy} sizes="(min-width: 1024px) 480px, 90vw" />
            </div>
          ))}
        </div>

        <div className="show-infos">
          {projects.map((p) => (
            <div key={p.title} className="show-info">
              <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-none break-words">
                {p.title}
              </h3>
              <div className="flex items-center gap-3 mt-6">
                <Link
                  href={p.caseStudy}
                  data-hint-label="Case Study"
                  data-hint={`See how ${p.title} was built`}
                  className={`${bracketButton} h-12 px-6`}
                >
                  <Brackets />
                  <span className={bracketLabel}>View case study</span>
                </Link>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${p.title} live site`}
                  data-hint-label="Live Link"
                  data-hint="Opens the live site"
                  className={`${bracketButton} w-12 h-12`}
                >
                  <Brackets />
                  <Icon
                    icon="lucide:arrow-up-right"
                    className="text-base text-brand-tint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
