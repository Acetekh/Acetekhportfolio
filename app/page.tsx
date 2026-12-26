import type { Metadata } from "next";
import Link from "next/link";
import AceHint from "@/components/AceHint";
import LandingBento from "@/components/landing/LandingBento";
import LocationTime from "@/components/landing/LocationTime";
import PageLoader from "@/components/landing/PageLoader";
import { site } from "@/lib/site";
import "@/components/landing/landing.css";

export const metadata: Metadata = {
  title: { absolute: "ACETEKH Portfolio" },
};

export default function LandingPage() {
  return (
    <div className="landing-page text-neutral-200 min-h-screen flex flex-col justify-between p-4 sm:p-6 md:p-10 select-none overflow-x-hidden">
      <PageLoader />

      {/* TOP BAR */}
      <header className="w-full max-w-[1240px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 text-xs text-neutral-400 font-medium tracking-wide z-30">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            aria-label="ACETEKH home"
            className="w-8 h-8 rounded-full bg-white p-1.5 flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny logo */}
            <img src={site.logo} alt="" width={28} height={27} decoding="async" className="w-full h-full object-contain" />
          </Link>
          <span className="text-neutral-500">{site.role}</span>
        </div>

        <LocationTime />
      </header>

      <LandingBento />

      <AceHint defaultHint={{ label: "Ace Hint", text: "Hover or click any card" }} />
    </div>
  );
}
