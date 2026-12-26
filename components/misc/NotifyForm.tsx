"use client";

import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";

/** Launch-alert email form on /coming-soon. Front-end only, like the legacy page. */
export default function NotifyForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Subscribed!");
      }}
      className="space-y-3 pt-2"
    >
      <input
        type="email"
        required
        placeholder="ENTER EMAIL ADDRESS"
        aria-label="Email address"
        className="w-full bg-black/50 border border-neutral-800 px-4 py-3.5 text-xs text-white placeholder:text-neutral-600 font-mono focus:outline-hidden focus:border-brand-tint transition-colors"
      />

      <button
        type="submit"
        className="w-full relative group inline-flex items-center justify-center px-6 py-4 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/10 transition-all duration-300 cursor-pointer"
      >
        <Brackets />
        <span className="text-xs font-mono tracking-[0.15em] uppercase text-white font-semibold flex items-center gap-2">
          Request Launch Alert
          <Icon
            icon="lucide:arrow-right"
            className="text-base text-brand-tint transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </button>
    </form>
  );
}
