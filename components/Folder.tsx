import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import "./folder.css";

// both folder shapes are drawn on a 400 by 300 box, the folder keeps that ratio so they never stretch
const backPath =
  "M0,30 Q0,8 22,8 H128 C146,8 150,30 170,30 H378 Q400,30 400,52 V278 Q400,300 378,300 H22 Q0,300 0,278 Z";
const frontPath =
  "M0,172 Q0,150 22,150 H140 C160,150 164,126 186,126 H378 Q400,126 400,148 V278 Q400,300 378,300 H22 Q0,300 0,278 Z";

// how bright a hex colour looks, 0 is black and 1 is white
function brightness(hex: string) {
  const [r, g, b] = [1, 3, 5].map((k) => {
    const c = parseInt(hex.slice(k, k + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// cuts the front flap to shape. it lives in the style because safari loses a shared svg clip when pages swap
const flapMask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="none"><path d="${frontPath}"/></svg>`,
)}")`;

export type FolderProps = {
  title: string;
  type: string;
  initials: string;
  logo?: string;
  image: string;
  frost: string;
  color: string;
  href: string;
  sizes: string;
  eager?: boolean;
  className?: string;
};

export default function Folder({ title, type, initials, logo, image, frost, color, href, sizes, eager, className = "" }: FolderProps) {
  // light folders get dark ink, near black ones get an outline so they don't vanish into the page
  const lum = brightness(color);
  const tone = lum > 0.6 ? " is-light" : lum < 0.02 ? " is-dark" : "";
  return (
    <article className={`folder${tone} ${className}`} style={{ "--tint": color } as CSSProperties}>
      <svg viewBox="0 0 400 300" className="folder-back" aria-hidden>
        <path d={backPath} />
      </svg>
      <div className="folder-shot">
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
          className="object-cover object-top"
        />
      </div>
      <div className="folder-front" style={{ maskImage: flapMask }}>
        <div className="folder-frost" style={{ backgroundImage: `url(${frost})` }} />
        <span className="folder-type">{type}</span>
        <span className="folder-logo" aria-hidden>
          {logo ? <span className="folder-logo-mark" style={{ maskImage: `url(${logo})` }} /> : initials}
        </span>
      </div>
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="folder-edge" aria-hidden>
        <path d={frontPath} vectorEffect="non-scaling-stroke" />
      </svg>
      <Link
        href={href}
        aria-label={`Read the ${title} case study`}
        data-hint-label="Case Study"
        data-hint={`See how ${title} was built`}
        className="absolute inset-0 z-10"
      />
    </article>
  );
}
