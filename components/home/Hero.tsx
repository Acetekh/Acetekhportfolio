import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { site } from "@/lib/site";
import ParticleCanvas from "./ParticleCanvas";
import RotatingSkill from "./RotatingSkill";
import StatsCounters from "./StatsCounters";

export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="min-h-[75vh] mt-5 flex flex-col justify-center items-center text-center px-4 py-12 relative overflow-hidden"
      >
        {/* Particle constellation, scoped to this section */}
        <ParticleCanvas />

        <div className="relative z-10 w-full flex flex-col items-center">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-white/10 text-neutral-300 text-xs font-medium tracking-wide mb-8 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-brand-tint animate-pulse" />
            <span className="text-neutral-200">Available for Work</span>
          </div>

          {/* Title + rotating skill */}
          <div className="space-y-1 mb-10 max-w-5xl mx-auto">
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight uppercase text-neutral-500">
              CREATIVE
            </h2>
            <div className="h-[55px] sm:h-[85px] md:h-[110px] overflow-hidden flex justify-center items-center">
              <RotatingSkill />
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-4 sm:mt-2 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 z-10 relative mb-16">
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
      </section>

      {/* Scroll down indicator */}
      <a
        href="#featured-work"
        aria-label="Scroll to featured work"
        className="flex flex-col items-center text-neutral-500 group cursor-pointer"
      >
        <Icon icon="lucide:arrow-down" className="text-lg sm:text-xl animate-bounce text-brand-tint/30" />
      </a>
    </>
  );
}
