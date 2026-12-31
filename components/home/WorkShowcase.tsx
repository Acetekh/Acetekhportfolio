"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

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

// both folder shapes are drawn on a 400 by 300 box, the folder keeps that ratio so they never stretch
const backPath =
  "M0,30 Q0,8 22,8 H128 C146,8 150,30 170,30 H378 Q400,30 400,52 V278 Q400,300 378,300 H22 Q0,300 0,278 Z";
const frontPath =
  "M0,172 Q0,150 22,150 H140 C160,150 164,126 186,126 H378 Q400,126 400,148 V278 Q400,300 378,300 H22 Q0,300 0,278 Z";

// same slow eased scroll as the dock, stops as soon as the user scrolls
function glideToStep(track: HTMLElement, i: number, last: number, frame: { current: number }) {
  cancelAnimationFrame(frame.current);
  const html = document.documentElement;
  const run = track.offsetHeight - window.innerHeight;
  const start = window.scrollY;
  const end = track.getBoundingClientRect().top + start + (run * i) / last;
  const done = () => {
    cancelAnimationFrame(frame.current);
    html.style.scrollBehavior = "";
    window.removeEventListener("wheel", done);
    window.removeEventListener("touchstart", done);
  };
  html.style.scrollBehavior = "auto";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, end);
    done();
    return;
  }
  const dur = Math.min(1800, Math.max(900, 900 + Math.abs(end - start) * 0.15));
  window.addEventListener("wheel", done, { passive: true });
  window.addEventListener("touchstart", done, { passive: true });
  const t0 = performance.now();
  const step = () => {
    const p = Math.min(1, (performance.now() - t0) / dur);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    window.scrollTo(0, start + (end - start) * e);
    if (p < 1) frame.current = requestAnimationFrame(step);
    else done();
  };
  frame.current = requestAnimationFrame(step);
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
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id="folder-front" clipPathUnits="objectBoundingBox">
          <path d={frontPath} transform="scale(0.0025 0.003333)" />
        </clipPath>
      </svg>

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
              <article className="folder" style={{ "--tint": p.color } as CSSProperties}>
                <svg viewBox="0 0 400 300" className="folder-back" aria-hidden>
                  <path d={backPath} />
                </svg>
                <div className="folder-shot">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 480px, 90vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="folder-front">
                  <div className="folder-frost" style={{ backgroundImage: `url(${p.frost})` }} />
                  <span className="folder-type">{p.type}</span>
                  <span className="folder-logo" aria-hidden>
                    {p.logo ? (
                      <span className="folder-logo-mark" style={{ maskImage: `url(${p.logo})` }} />
                    ) : (
                      p.initials
                    )}
                  </span>
                </div>
                <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="folder-edge" aria-hidden>
                  <path d={frontPath} vectorEffect="non-scaling-stroke" />
                </svg>
                <Link
                  href={p.caseStudy}
                  aria-label={`Read the ${p.title} case study`}
                  data-hint-label="Case Study"
                  data-hint={`See how ${p.title} was built`}
                  className="absolute inset-0 z-10"
                />
              </article>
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
                  className="inline-flex items-center px-6 py-3 rounded-full bg-white text-neutral-950 text-sm font-semibold"
                >
                  View case study
                </Link>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${p.title} live site`}
                  data-hint-label="Live Link"
                  data-hint="Opens the live site"
                  className="w-12 h-12 rounded-full border border-white/25 text-white flex items-center justify-center hover:border-brand-tint/70 hover:text-brand-tint/70 transition-colors duration-300"
                >
                  <Icon icon="lucide:arrow-up-right" className="text-xl" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
