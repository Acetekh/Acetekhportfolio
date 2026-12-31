"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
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

// "Frontend / Portfolio" shows as Portfolio
const typeOf = (label: string) => label.split(" / ").pop()!;
const frosts = projects.map((p) => media(p.image, { width: 400, blur: 1200 }));

export default function ProjectArchive() {
  const [filter, setFilter] = useState<Filter>("all");
  const [count, setCount] = useState(PAGE);
  // cards from here on are new, so they stagger in
  const [from, setFrom] = useState(0);
  const [fading, setFading] = useState(false);
  const [lit, setLit] = useState<number[]>([]);
  const [hot, setHot] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const glide = useRef(0);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  function applyFilter(next: Filter) {
    if (next === filter) return;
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

  function viewMore() {
    setFrom(count);
    setCount(count + PAGE);
  }

  // back to the first few, and up to the top of the grid so they aren't left at the bottom
  function viewLess() {
    setFrom(0);
    setCount(PAGE);
    const grid = gridRef.current;
    if (grid) glideTo(grid.getBoundingClientRect().top + window.scrollY - 140, glide);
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

        <div className="relative flex items-center gap-1 sm:gap-2 p-1.5 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-full">
          {projectFilters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => applyFilter(f.value)}
              aria-pressed={filter === f.value}
              data-hint-label="Filter"
              data-hint={`View only ${f.label} projects`}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${
                filter === f.value ? "bg-white/10 text-white font-medium" : "text-neutral-400 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <FolderDefs />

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
                  className={`arch-card${hot === i ? " is-hot" : ""}`}
                  style={{ "--i": Math.max(0, k - from) } as CSSProperties}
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
                data-hint-label="Projects"
                data-hint={count < list.length ? "Show the next few" : "Back to the first few"}
                className="relative group inline-flex items-center justify-center px-8 py-4 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300 cursor-pointer"
              >
                <Brackets size="w-3 h-3" color="border-white" offset />
                <span className="text-xs sm:text-sm font-mono tracking-[0.2em] uppercase text-white font-medium flex items-center gap-3">
                  {count < list.length ? "View more" : "View less"}
                  <Icon
                    icon={count < list.length ? "lucide:arrow-down" : "lucide:arrow-up"}
                    className={`text-base transition-transform duration-300 text-brand-tint ${
                      count < list.length ? "group-hover:translate-y-0.5" : "group-hover:-translate-y-0.5"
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
