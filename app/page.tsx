import type { Metadata } from "next";
import { media } from "@/lib/media";
import Link from "next/link";
import Ace from "@/components/ace/Ace";
import Intro from "@/components/landing/Intro";
import LandingBento from "@/components/landing/LandingBento";
import LocationTime from "@/components/landing/LocationTime";
import { site } from "@/lib/site";
import "@/components/landing/landing.css";

export const metadata: Metadata = {
  title: { absolute: "ACETEKH | Frontend Developer & UI/UX Designer" },
};

// late enough that the intro is over
const hello = [{ at: 6400, text: "Hey, I'm Ace. Point at any card and I'll tell you what's inside." }];

export default function LandingPage() {
  return (
    <div className="landing-page text-neutral-200 min-h-screen flex flex-col justify-between p-4 sm:p-6 md:p-10 select-none overflow-x-hidden">
      <Intro>
        <header className="w-full max-w-[1240px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 text-xs text-neutral-400 font-medium tracking-wide z-30">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              aria-label="ACETEKH home"
              className="w-8 h-8 rounded-full bg-white p-1.5 flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny logo */}
              <img src={media(site.logo)} alt="" width={28} height={27} decoding="async" className="w-full h-full object-contain" />
            </Link>
            <span className="text-neutral-500">{site.role}</span>
          </div>

          <LocationTime />
        </header>

        <LandingBento />

        <Ace nudges={hello} />
      </Intro>
    </div>
  );
}
