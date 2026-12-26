"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Brackets from "@/components/Brackets";
import { site } from "@/lib/site";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
];

/** Floating bottom dock with section links; on mobile the links open in a panel above it. */
export default function Dock() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on any click outside it (and outside the toggle)
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !toggleRef.current?.contains(target)) setMenuOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [menuOpen]);

  return (
    <>
      <nav
        aria-label="Sections"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[620px] rounded-full p-2 px-3 sm:px-4 grid grid-cols-3 items-center shadow-2xl border border-white/10 backdrop-blur-2xl bg-neutral-900/90"
      >
        <div className="flex items-center justify-start">
          <Link
            href="/"
            aria-label={`${site.name} home`}
            data-hint-label="Navigation"
            data-hint="Click to return to the homepage"
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-white/20 shrink-0 flex items-center justify-center bg-white p-1.5"
          >
            <span className="relative w-full h-full">
              <Image src={site.logo} alt={site.name} fill sizes="40px" className="object-contain" />
            </span>
          </Link>
        </div>

        <div className="flex items-center justify-center">
          <div className="hidden md:flex items-center gap-2.5 sm:gap-5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-400 whitespace-nowrap">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex md:hidden items-center justify-center relative">
            <button
              ref={toggleRef}
              type="button"
              aria-label="Open section menu"
              aria-expanded={menuOpen}
              aria-controls="home-mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
              className="relative px-5 py-3 text-white focus:outline-hidden flex items-center justify-center cursor-pointer"
            >
              <Brackets size="w-2 h-2" color="border-white" thickness="1" hover={false} />
              <div className="flex flex-col space-y-1 items-center justify-center">
                <span className="w-5 h-0.5 bg-white block" />
                <span className="w-5 h-0.5 bg-white block" />
                <span className="w-5 h-0.5 bg-white block" />
              </div>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <a
            href="#contact"
            className="bg-white text-black hover:bg-neutral-200 text-[10px] sm:text-xs font-bold uppercase px-3 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all duration-200 flex items-center gap-1 shrink-0"
          >
            <span>Contact</span>
            <span className="text-xs font-bold">+</span>
          </a>
        </div>
      </nav>

      {/* Mobile dropdown (full width, matching the dock) */}
      <div
        id="home-mobile-menu"
        ref={menuRef}
        className={`${menuOpen ? "flex" : "hidden"} md:hidden fixed bottom-24 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[620px] rounded-2xl p-5 flex-col items-center gap-4 shadow-2xl border border-white/10 backdrop-blur-2xl bg-neutral-900/90 text-center`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setMenuOpen(false)}
            className="text-sm font-semibold uppercase tracking-wider text-neutral-300 hover:text-white py-2 w-full block transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
