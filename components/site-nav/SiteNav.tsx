"use client";

import { useEffect, useState } from "react";
import { media } from "@/lib/media";
import Link from "next/link";
import { Icon } from "@iconify/react";
import LiveClock from "@/components/LiveClock";
import { site, socials } from "@/lib/site";
import "./site-nav.css";

// two thresholds so it doesn't flicker back and forth at one point
const ENTER_NOTCH = 64;
const EXIT_NOTCH = 24;

// 1 is solid white, lower is more see-through
const FILL_ALPHA = 0.94;

export default function SiteNav({ homeHref = "/home" }: { homeHref?: string }) {
  const [notch, setNotch] = useState(false);

  useEffect(() => {
    let ticking = false;
    let current = false;
    const update = () => {
      const y = window.scrollY;
      const next = current ? y > EXIT_NOTCH : y > ENTER_NOTCH;
      if (next !== current) {
        current = next;
        setNotch(next);
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-nav" data-state={notch ? "notch" : "pill"}>
      {/* goo filter */}
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <filter id="nav-goo" x="-10%" y="-50%" width="120%" height="200%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11"
              result="goo"
            />
            <feColorMatrix
              in="goo"
              type="matrix"
              values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${FILL_ALPHA} 0`}
            />
          </filter>
        </defs>
      </svg>

      <div className="nav-glass nav-shape" aria-hidden />

      <div className="nav-goo" aria-hidden>
        <div className="nav-blob nav-blob--anchor" />
        <div className="nav-blob nav-blob--body nav-shape" />
      </div>

      <div className="nav-content nav-shape">
        <Link href={homeHref} className="nav-brand" aria-label={`${site.name} home`}
          data-hint-label="Navigation" data-hint="Back home">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny logo, width animates */}
          <img src={media(site.logo)} alt="" width={30} height={29} />
        </Link>

        <div className="nav-socials">
          {socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <Icon icon={s.icon} />
            </a>
          ))}
        </div>

        <div className="nav-meta">
          <span className="nav-dot" aria-hidden />
          <span className="nav-city">
            {site.city} <span aria-hidden>•</span>
          </span>
          <LiveClock />
        </div>
      </div>
    </header>
  );
}
