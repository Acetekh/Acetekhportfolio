"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import TiltCard from "./TiltCard";
import { projectFilters, projects, type Project, type ProjectFilter } from "@/content/projects";

type Filter = "all" | ProjectFilter;

const FADE_MS = 400;

const liveLinkClass =
  "w-12 h-12 rounded-full bg-neutral-900 border border-white/10 hover:border-brand-tint/70 text-white hover:text-brand-tint/70 flex items-center justify-center transition-all duration-300 hover:scale-105";

function ProjectRow({
  project,
  index,
  displayed,
  hidden,
  mirror,
}: {
  project: Project;
  index: number;
  displayed: boolean;
  hidden: boolean;
  mirror: boolean;
}) {
  const external = project.liveUrl.startsWith("http");
  const arrow = <Icon icon="lucide:arrow-up-right" className="text-xl" />;

  return (
    <div
      className={`project-item grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${hidden ? "item-hidden" : ""}`}
      style={displayed ? undefined : { display: "none" }}
      data-category={project.filter}
    >
      <div className={`lg:col-span-7 relative group [perspective:900px] ${mirror ? "order-1 lg:order-2" : ""}`}>
        <Link href={project.href} className="block" title={project.linkTitle}>
          <TiltCard className="relative w-full h-[340px] sm:h-[420px] bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
              {...(index === 0 ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
              className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center shadow-xl scale-90 group-hover:scale-100 transition-transform duration-300">
                <Icon icon="lucide:plus" className="text-2xl text-white" />
              </span>
            </div>
          </TiltCard>
        </Link>
      </div>
      <div className={`lg:col-span-5 space-y-4 lg:px-4 ${mirror ? "order-2 lg:order-1" : ""}`}>
        <span
          className={`block leading-6 text-xs font-mono font-semibold tracking-wider ${
            project.labelTone === 80 ? "text-brand-tint/80" : "text-brand-tint/70"
          }`}
        >
          {project.label}
        </span>
        <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight sm:leading-10">{project.title}</h3>
        <div className="pt-2">
          {external ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              data-hint-label="Live Link"
              data-hint="Click to open the live deployment"
              className={liveLinkClass}
            >
              {arrow}
            </a>
          ) : (
            <Link
              href={project.liveUrl}
              aria-label={`${project.title}: coming soon`}
              data-hint-label="Live Link"
              data-hint="Click to open the live deployment"
              className={liveLinkClass}
            >
              {arrow}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/** Heading, filter pills and the alternating project list. */
export default function ProjectArchive() {
  const [filter, setFilter] = useState<Filter>("all");
  const [displayed, setDisplayed] = useState<boolean[]>(() => projects.map(() => true));
  const [hidden, setHiddenState] = useState<boolean[]>(() => projects.map(() => false));
  const hiddenRef = useRef(hidden);
  const pending = useRef<{ rafs: number[]; timeouts: ReturnType<typeof setTimeout>[] }>({ rafs: [], timeouts: [] });

  useEffect(() => {
    const p = pending.current;
    return () => {
      p.rafs.forEach(cancelAnimationFrame);
      p.timeouts.forEach(clearTimeout);
    };
  }, []);

  function setHidden(next: boolean[]) {
    hiddenRef.current = next;
    setHiddenState(next);
  }

  function applyFilter(category: Filter) {
    setFilter(category);
    const shows = projects.map((p) => category === "all" || p.filter === category);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayed(shows);
      setHidden(shows.map((s) => !s));
      return;
    }

    // Leaving cards fade out first; entering cards become display:grid while still
    // "hidden", then (after two frames, so the browser registers that state) fade in.
    setDisplayed((prev) => prev.map((d, i) => shows[i] || d));
    setHidden(hiddenRef.current.map((h, i) => (shows[i] ? h : true)));

    const p = pending.current;
    p.rafs.push(
      requestAnimationFrame(() => {
        p.rafs.push(requestAnimationFrame(() => setHidden(hiddenRef.current.map((h, i) => (shows[i] ? false : h)))));
      }),
    );
    p.timeouts.push(
      setTimeout(() => setDisplayed((prev) => prev.map((d, i) => (hiddenRef.current[i] ? false : d))), FADE_MS),
    );
  }

  // Alternate image/text sides across the cards visible under the current filter
  let visibleIndex = 0;

  return (
    <>
      {/* Header & Category Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-20">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">Archive</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-1">
            All <span className="text-neutral-500">Projects</span>
          </h1>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 p-1.5 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-full">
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

      <div
        className="flex flex-col gap-24"
        data-hint-label="ACE Assistant"
        data-hint="Explore frontend, UI/UX & mobile builds"
      >
        {projects.map((project, i) => {
          const visible = filter === "all" || project.filter === filter;
          const mirror = visible && visibleIndex++ % 2 === 1;
          return (
            <ProjectRow
              key={`${project.title}-${i}`}
              project={project}
              index={i}
              displayed={displayed[i]}
              hidden={hidden[i]}
              mirror={mirror}
            />
          );
        })}
      </div>
    </>
  );
}
