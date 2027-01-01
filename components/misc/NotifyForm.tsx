"use client";

import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { bracketButton, bracketLabel } from "@/components/bracket-button";

// not connected to anything yet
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
        className={`${bracketButton} w-full px-6 py-4 cursor-pointer`}
      >
        <Brackets />
        <span className={bracketLabel}>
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
