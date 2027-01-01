"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import AboutOverlay from "./AboutOverlay";
import TechMarquee from "./TechMarquee";
import { site } from "@/lib/site";

const DEFAULT_TEXT = "AceTekh";

const cardBase =
  "glass-card bento-item rounded-3xl p-6 flex flex-col justify-between cursor-pointer group transition-all duration-300";

const resumeButton =
  "flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer";

function DownloadIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  );
}

function CardFooter({ label }: { label: string }) {
  return (
    <div className="flex justify-between items-center text-neutral-400 group-hover:text-white transition-colors">
      <span className="font-medium text-sm">{label}</span>
      <svg
        className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H7M17 7V17" />
      </svg>
    </div>
  );
}

// hovering a card swaps the big title to that card's name
export default function LandingBento() {
  const [title, setTitle] = useState(DEFAULT_TEXT);
  const [swapping, setSwapping] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [pickingColour, setPickingColour] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const blackLink = useRef<HTMLAnchorElement>(null);
  const shown = useRef(DEFAULT_TEXT);
  const swapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (swapTimer.current) clearTimeout(swapTimer.current);
    },
    [],
  );

  function updateTitle(next: string) {
    if (shown.current === next) return;
    shown.current = next;
    setSwapping(true);
    if (swapTimer.current) clearTimeout(swapTimer.current);
    swapTimer.current = setTimeout(() => {
      setTitle(next);
      setSwapping(false);
    }, 120);
  }

  const closeAbout = useCallback(() => setAboutOpen(false), []);

  function onResumeClick(e: MouseEvent<HTMLDivElement>) {
    if ((e.target as Element).closest("a, button")) return;
    setPickingColour(false);
    setResumeOpen((o) => !o);
  }

  function pickColour() {
    // the download button goes away, so keep keyboard focus in the card
    flushSync(() => setPickingColour(true));
    blackLink.current?.focus({ preventScroll: true });
  }

  function onAboutKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setAboutOpen(true);
    }
  }

  return (
    <main className="relative w-full max-w-[1240px] mx-auto my-auto pt-12 sm:pt-16 pb-8">
      <div className="absolute -top-2 sm:-top-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none w-full text-center">
        <h1
          className={`dynamic-title text-[14vw] sm:text-[110px] font-semibold tracking-tight leading-none drop-shadow-2xl ${
            swapping ? "title-swap" : ""
          }`}
        >
          {title}
        </h1>
      </div>

      <div
        className="grid grid-cols-12 gap-4 relative z-20"
        onMouseLeave={() => updateTitle(DEFAULT_TEXT)}
        data-hint-label="AI Assistant"
        data-hint="Have a look around my work"
      >
        {/* About */}
        <div
          role="button"
          tabIndex={0}
          aria-haspopup="dialog"
          data-title="About"
          data-hint-label="About"
          data-hint="A bit about me"
          onMouseEnter={() => updateTitle("About")}
          onClick={() => setAboutOpen(true)}
          onKeyDown={onAboutKey}
          className={`${cardBase} col-span-12 sm:col-span-6 md:col-span-3 min-h-[200px] md:h-[280px]`}
        >
          <div />
          <CardFooter label="About" />
        </div>

        {/* Portfolio */}
        <Link
          href="/home"
          data-title="Portfolio"
          data-hint-label="Portfolio"
          data-hint="Everything I've built"
          onMouseEnter={() => updateTitle("Portfolio")}
          className={`${cardBase} col-span-12 sm:col-span-6 md:col-span-9 min-h-[200px] md:h-[280px]`}
        >
          <div />
          <CardFooter label="Portfolio" />
        </Link>

        {/* Contact */}
        <Link
          href="/home#contact"
          data-title="Contact"
          data-hint-label="Contact"
          data-hint="Send me a message"
          onMouseEnter={() => updateTitle("Contact")}
          className={`${cardBase} col-span-12 md:col-span-6 min-h-[220px] md:h-[320px]`}
        >
          <div />
          <CardFooter label="Contact" />
        </Link>

        {/* Profile */}
        <div
          data-title="Hello 🙂"
          data-hint-label="Profile"
          data-hint="Hey, that's me"
          onMouseEnter={() => updateTitle("Hello 🙂")}
          className="glass-card bento-item col-span-12 sm:col-span-6 md:col-span-3 min-h-[260px] md:h-[320px] rounded-3xl overflow-hidden cursor-pointer relative group"
        >
          <div className="w-full h-full min-h-[260px] flex items-center justify-center">
            <Image
              src="/image/acetekh-logo.png"
              alt="ACETEKH logo"
              width={1024}
              height={974}
              sizes="130px"
              className="w-[42%] h-auto group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Stack and resume */}
        <div className="col-span-12 sm:col-span-6 md:col-span-3 flex flex-col gap-4">
          <div
            data-title="Stack"
            data-hint-label="Tech Stack"
            data-hint="Point at a badge to see what I use it for"
            onMouseEnter={() => updateTitle("Stack")}
            className="glass-card bento-item h-[120px] md:h-[150px] rounded-3xl cursor-pointer relative overflow-hidden flex items-center"
          >
            <TechMarquee />
          </div>

          <div
            data-title="Resume"
            data-hint-label="Resume"
            data-hint="View or download my CV"
            onMouseEnter={() => updateTitle("Resume")}
            onClick={onResumeClick}
            className="glass-card bento-item h-[126px] md:h-[154px] rounded-3xl p-6 flex flex-col justify-between cursor-pointer group relative overflow-hidden transition-all duration-300"
          >
            <div />
            <CardFooter label="Resume" />

            {/* opens on click */}
            <div
              inert={!resumeOpen}
              className={`absolute inset-0 bg-neutral-900/90 backdrop-blur-md p-6 flex flex-col justify-center gap-3 transition-all duration-300 z-10 ${
                resumeOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                {pickingColour ? "Pick a colour" : "Resume Options"}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {pickingColour ? (
                  <>
                    <a
                      ref={blackLink}
                      href={site.cv}
                      download="Philip Clement CV.pdf"
                      data-hint-label="Black resume"
                      data-hint="Looks best on a screen"
                      className={resumeButton}
                    >
                      Black
                    </a>
                    <a
                      href={site.cvWhite}
                      download="Philip Clement CV White.pdf"
                      data-hint-label="White resume"
                      data-hint="Best if you want to print it"
                      className={resumeButton}
                    >
                      White
                    </a>
                  </>
                ) : (
                  <>
                    <a
                      href={site.cv}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={resumeButton}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      View
                    </a>
                    <button type="button" onClick={pickColour} className={resumeButton}>
                      <DownloadIcon />
                      Download
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AboutOverlay open={aboutOpen} onClose={closeAbout} />
    </main>
  );
}
