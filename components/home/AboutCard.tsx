import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { bracketButton, bracketButtonBrand, bracketLabel } from "@/components/bracket-button";
import { media } from "@/lib/media";
import { site } from "@/lib/site";
import StatsCounters from "./StatsCounters";

const PHOTO = "/image/me-portrait.png";

// a profile card, photo on top and the details under it
export default function AboutCard() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-[36px] border border-white/15 bg-[#0e0b0c]">
      {/* eslint-disable-next-line @next/next/no-img-element -- sized by css */}
      <img
        src={media(PHOTO, { width: 1140 })}
        alt="Philip Clement in mirrored sunglasses"
        loading="lazy"
        decoding="async"
        className="block w-full aspect-[38/31] object-cover object-[50%_23%] mask-[linear-gradient(to_bottom,#000_72%,transparent)]"
      />

      <div className="relative -mt-6 px-6 pb-6 sm:px-7 sm:pb-7 flex flex-col gap-5">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-white">{site.owner}</h2>
          <p className="mt-1 text-sm text-neutral-400">@acetekh</p>
        </div>

        <div className="text-sm leading-relaxed">
          <p className="font-medium text-white">{site.role}</p>
          <p className="mt-2 text-neutral-300">
            I design it in Figma then build it for web and mobile. I care how it looks, feels and works.
          </p>
        </div>

        <StatsCounters />

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            data-hint-label="Hire Me"
            data-hint="Takes you straight to my contact form"
            className={`${bracketButtonBrand} flex-1 px-3 py-3.5`}
          >
            <Brackets color="border-brand-tint" />
            <span className={bracketLabel}>Hire Me</span>
          </a>

          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            data-hint-label="Resume"
            data-hint="My resume, opens in a new tab"
            className={`${bracketButton} flex-1 px-3 py-3.5`}
          >
            <Brackets />
            <span className={bracketLabel}>
              View Resume
              <Icon
                icon="lucide:arrow-up-right"
                className="text-base text-brand-tint transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
