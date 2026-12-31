"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import Folder, { FolderDefs } from "@/components/Folder";
import { glideTo } from "@/lib/glide";
import { media } from "@/lib/media";
import ParticleCanvas from "./ParticleCanvas";
import { projectFilters, projects, type ProjectFilter } from "@/content/projects";

type Filter = "all" | ProjectFilter;

const PAGE = 8;
const FADE_MS = 250;
// how long the extra cards take to fade away on view less
const LEAVE_MS = 450;

// "Frontend / Portfolio" shows as Portfolio
const typeOf = (label: string) => label.split(" / ").pop()!;
const frosts = projects.map((p) => media(p.image, { width: 400, blur: 1200 }));

export default function ProjectArchive() {
  const [filter, setFilter] = useState<Filter>("all");
  // the highlight moves straight away, the grid swaps after its fade
  const [picked, setPicked] = useState<Filter>("all");
  const [pill, setPill] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(PAGE);
  // cards from here on are new, so they stagger in
  const [from, setFrom] = useState(0);
  const [fading, setFading] = useState(false);
  const [lit, setLit] = useState<number[]>([]);
  const [hot, setHot] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const glide = useRef(0);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // grid height before view more or less, so it can grow or shrink to the new one
  const prevH = useRef<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  const list = projects.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.filter === filter);
  const shown = list.slice(0, count);
  const shownKey = shown.map((s) => s.i).join();

  useEffect(
    () => () => {
      cancelAnimationFrame(glide.current);
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    },
    [],
  );

  // light up the names of the folders near the middle of the screen
  useEffect(() => {
    const cards = [...(gridRef.current?.querySelectorAll<HTMLElement>("[data-i]") ?? [])];
    const inView = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const i = Number((e.target as HTMLElement).dataset.i);
          if (e.isIntersecting) inView.add(i);
          else inView.delete(i);
        });
        setLit([...inView]);
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [shownKey]);

  // where the gooey highlight sits, measured from the picked button
  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const place = () => {
      const b = bar.querySelector<HTMLElement>(`[data-filter="${picked}"]`);
      if (b) setPill({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(bar);
    return () => ro.disconnect();
  }, [picked]);

  function applyFilter(next: Filter) {
    if (next === picked) return;
    setPicked(next);
    const swap = () => {
      setFilter(next);
      setCount(PAGE);
      setFrom(0);
      setFading(false);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return swap();
    setFading(true);
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    fadeTimer.current = setTimeout(swap, FADE_MS);
  }

  // the grid eases to its new height instead of jumping
  useLayoutEffect(() => {
    const el = gridRef.current;
    const start = prevH.current;
    prevH.current = null;
    if (!el || start === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const end = el.offsetHeight;
    if (start === end) return;
    el.style.overflow = "clip";
    const a = el.animate([{ height: `${start}px` }, { height: `${end}px` }], {
      duration: 650,
      easing: "cubic-bezier(0.2, 0.9, 0.3, 1)",
    });
    a.onfinish = a.oncancel = () => (el.style.overflow = "");
  }, [count]);

  function viewMore() {
    prevH.current = gridRef.current?.offsetHeight ?? null;
    setFrom(count);
    setCount(count + PAGE);
  }

  // back to the first few, and up to the top of the grid so they aren't left at the bottom
  // the extra cards fade away while the page glides up, then the grid closes
  function viewLess() {
    const grid = gridRef.current;
    if (grid) glideTo(grid.getBoundingClientRect().top + window.scrollY - 140, glide);
    const close = () => {
      prevH.current = gridRef.current?.offsetHeight ?? null;
      setLeaving(false);
      setFrom(0);
      setCount(PAGE);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return close();
    setLeaving(true);
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    fadeTimer.current = setTimeout(close, LEAVE_MS);
  }

  function jumpTo(i: number) {
    const card = gridRef.current?.querySelector<HTMLElement>(`[data-i="${i}"]`);
    if (card) glideTo(card.getBoundingClientRect().top + window.scrollY - 140, glide);
  }

  return (
    <>
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 py-12 mb-12">
        <ParticleCanvas />
        <div className="relative">
          <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">Archive</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-1">
            All <span className="text-neutral-500">Projects</span>
          </h1>
        </div>

        <div
          ref={barRef}
          className="relative flex items-center gap-1 sm:gap-2 p-1.5 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-full"
        >
          {/* gooey highlight: a blob and a slower drop that stretch into each other when it moves */}
          {pill && (
            <div className="filt-goo" aria-hidden>
              {["", " is-trail"].map((c) => (
                <span key={c} className={`filt-blob${c}`} style={{ left: pill.x, top: pill.y, width: pill.w, height: pill.h }} />
              ))}
            </div>
          )}
          {projectFilters.map((f) => (
            <button
              key={f.value}
              type="button"
              data-filter={f.value}
              onClick={() => applyFilter(f.value)}
              aria-pressed={picked === f.value}
              data-hint-label="Filter"
              data-hint={`View only ${f.label} projects`}
              className={`relative px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${
                picked === f.value ? `${pill ? "" : "bg-white/10 "}text-white font-medium` : "text-neutral-400 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <FolderDefs />
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id="filt-goo" x="-10%" y="-60%" width="120%" height="220%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
          <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
        </filter>
      </svg>

      <div className="arch">
        <nav aria-label="Projects on this page" className={`arch-ruler ${fading ? "is-fading" : ""}`}>
          <ol>
            {shown.map(({ p, i }, k) => (
              <li key={`${filter}-${p.title}`}>
                <button
                  type="button"
                  onClick={() => jumpTo(i)}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot(null)}
                  className={`arch-name${lit.includes(i) ? " is-on" : ""}${hot === i ? " is-hot" : ""}`}
                  data-hint-label="Jump"
                  data-hint={`Scroll to ${p.title}`}
                >
                  <span className="arch-tick" aria-hidden />
                  <span className="arch-name-text">{p.title}</span>
                </button>
                {k < shown.length - 1 && (
                  <span className="arch-minor" aria-hidden>
                    <i />
                    <i />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div>
          <div
            ref={gridRef}
            className={`arch-grid ${fading ? "is-fading" : ""}`}
            data-hint-label="ACE Assistant"
            data-hint="Filter by frontend, UI/UX or mobile"
          >
            {shown.map(({ p, i }, k) => {
              const external = p.liveUrl.startsWith("http");
              const live = {
                "aria-label": external ? `Open ${p.title} live site` : `${p.title}: coming soon`,
                "data-hint-label": "Live Link",
                "data-hint": "Opens the live site",
                className: "arch-live",
              };
              const arrow = <Icon icon="lucide:arrow-up-right" />;
              return (
                <div
                  key={`${filter}-${p.title}`}
                  data-i={i}
                  className={`arch-card${hot === i ? " is-hot" : ""}${from > 0 && k >= PAGE ? " is-dropping" : ""}${leaving && k >= PAGE ? " is-leaving" : ""}`}
                  style={{ "--i": Math.max(0, k - from), "--o": Math.max(0, shown.length - 1 - k) } as CSSProperties}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot(null)}
                >
                  <Folder
                    title={p.title}
                    type={typeOf(p.label)}
                    initials={p.initials}
                    logo={p.logo}
                    image={p.image}
                    frost={frosts[i]}
                    color={p.color}
                    href={p.href}
                    sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 50vw"
                    eager={k < 2}
                  />
                  <div className="arch-meta">
                    <div className="min-w-0">
                      <h2 className="arch-title">{p.title}</h2>
                      <span className="arch-type">{typeOf(p.label)}</span>
                    </div>
                    {external ? (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" {...live}>
                        {arrow}
                      </a>
                    ) : (
                      <Link href={p.liveUrl} {...live}>
                        {arrow}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ace offers to talk once they reach here */}
          <div data-ace-ask aria-hidden />

          {list.length > PAGE && (
            <div className="flex justify-center mt-20">
              <button
                type="button"
                onClick={count < list.length ? viewMore : viewLess}
                disabled={leaving}
                data-hint-label="Projects"
                data-hint={count < list.length ? "Show the next few" : "Back to the first few"}
                className="relative group inline-flex items-center justify-center px-8 py-4 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300 cursor-pointer"
              >
                <Brackets size="w-3 h-3" color="border-white" offset />
                <span className="text-xs sm:text-sm font-mono tracking-[0.2em] uppercase text-white font-medium flex items-center gap-3">
                  <span key={count < list.length ? "more" : "less"} className="arch-more-label">
                    {count < list.length ? "View more" : "View less"}
                  </span>
                  {/* one arrow that turns over, so the button morphs instead of swapping */}
                  <Icon
                    icon="lucide:arrow-down"
                    className={`text-base transition-[rotate,translate] duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] text-brand-tint ${
                      count < list.length ? "group-hover:translate-y-0.5" : "rotate-180 group-hover:-translate-y-0.5"
                    }`}
                  />
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
