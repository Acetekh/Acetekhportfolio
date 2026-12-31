import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { site } from "@/lib/site";
import StatsCounters from "./StatsCounters";

export default function HireActions() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full mb-16">
        <a
          href="#contact"
          data-hint-label="Hire Me"
          data-hint="Takes you straight to my contact form"
          className="relative group w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-brand/50 hover:bg-brand-hover backdrop-blur-md border border-brand-tint/30 transition-all duration-300"
        >
          <Brackets color="border-brand-tint" />
          <span className="text-xs sm:text-sm font-mono tracking-[0.15em] uppercase text-white font-semibold flex items-center gap-2.5 whitespace-nowrap">
            Hire Me
          </span>
        </a>

        <a
          href={site.cv}
          target="_blank"
          rel="noopener noreferrer"
          data-hint-label="Resume"
          data-hint="My resume, opens in a new tab"
          className="relative group w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300"
        >
          <Brackets />
          <span className="text-xs sm:text-sm font-mono tracking-[0.15em] uppercase text-white font-semibold flex items-center gap-2.5 whitespace-nowrap">
            View Resume
            <Icon
              icon="lucide:arrow-up-right"
              className="text-base text-brand-tint transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </a>
      </div>

      <StatsCounters />
    </div>
  );
}
