"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { site } from "@/lib/site";

// Fallback for the prerendered HTML; the real year is read in the browser (Next 16
// disallows reading the current time during prerender without a Suspense fallback).
const BUILD_YEAR = 2026;
const noopSubscribe = () => () => {};

export default function Footer() {
  // Server/prerender snapshot = BUILD_YEAR; the browser reads the real year.
  const year = useSyncExternalStore(noopSubscribe, () => new Date().getFullYear(), () => BUILD_YEAR);

  return (
    <footer className="relative z-10 border-t border-white/5 bg-ink pt-10 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-lg font-bold tracking-wider text-white">{site.name}</span>
            <p className="text-neutral-500 text-xs font-mono">
              © {year} All rights reserved.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-hint-label="Navigation"
            data-hint="Jumps back to the top of the page"
            className="relative group inline-flex items-center justify-center px-5 py-2.5 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300 cursor-pointer"
          >
            <Brackets size="w-2 h-2" color="border-white/60" hover={false} />
            <span className="text-[10px] font-mono tracking-[0.15em] uppercase text-white font-semibold flex items-center gap-2">
              Back to Top
              <Icon
                icon="lucide:arrow-up"
                className="text-sm text-brand-tint group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
