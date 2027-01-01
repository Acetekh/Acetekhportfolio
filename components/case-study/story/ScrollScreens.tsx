"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Laptop, Phone } from "./devices";
import type { SizedImage } from "@/content/case-studies/types";

type Props = { address: string; desktop: SizedImage; phone: SizedImage; screen: string };

// a laptop and a phone, both pages move as you scroll past
export default function ScrollScreens({ address, desktop, phone, screen }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pages = Array.from(el.querySelectorAll<HTMLElement>(".st-long"));
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      // 0 when the frame is a third of the way up the screen's bottom, 1 when it's nearly gone
      const start = innerHeight * 0.65;
      const end = -box.height * 0.55;
      const t = Math.min(1, Math.max(0, (start - box.top) / (start - end)));
      for (const page of pages) {
        const spare = page.offsetHeight - page.parentElement!.offsetHeight;
        page.style.transform = `translate3d(0, ${-t * Math.max(0, spare)}px, 0)`;
      }
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);

  return (
    <div ref={root} className="st-screens">
      <Laptop address={address}>
        <Image
          src={desktop.src}
          alt={desktop.alt}
          width={desktop.width}
          height={desktop.height}
          sizes="(min-width: 1280px) 940px, 76vw"
          className="st-long"
        />
      </Laptop>
      <Phone className="st-screens-phone" screen={screen}>
        <Image
          src={phone.src}
          alt={phone.alt}
          width={phone.width}
          height={phone.height}
          sizes="(min-width: 768px) 260px, 40vw"
          className="st-long"
        />
      </Phone>
    </div>
  );
}
