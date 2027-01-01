import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { LightboxTrigger } from "@/components/case-study/Lightbox";
import type { ImageRef } from "@/content/case-studies/types";
import { inkOn } from "./ink";

// signal, wifi and battery
function StatusIcons() {
  return (
    <svg viewBox="0 0 78 14" fill="currentColor">
      <rect y="8.5" width="3.4" height="4.5" rx="1" />
      <rect x="5.2" y="6" width="3.4" height="7" rx="1" />
      <rect x="10.4" y="3.5" width="3.4" height="9.5" rx="1" />
      <rect x="15.6" y="1" width="3.4" height="12" rx="1" />
      <path d="M34 3.6c2.5 0 4.8 1 6.5 2.6l1.4-1.5A11.4 11.4 0 0 0 34 1.5c-3 0-5.8 1.2-7.9 3.2l1.4 1.5A9.4 9.4 0 0 1 34 3.6Zm0 4c1.4 0 2.7.5 3.7 1.5l1.4-1.5A7.4 7.4 0 0 0 34 5.6c-2 0-3.8.8-5.1 2l1.4 1.5c1-1 2.3-1.5 3.7-1.5Zm2.3 3A3.3 3.3 0 0 0 34 9.7c-.9 0-1.7.3-2.3.9L34 13Z" />
      <rect x="49.5" y="1.5" width="23" height="11" rx="3.4" fill="none" stroke="currentColor" opacity="0.45" />
      <rect x="51.2" y="3.2" width="19.6" height="7.6" rx="2" />
      <path d="M74 5v4c.9-.3 1.5-1.1 1.5-2S74.9 5.3 74 5Z" opacity="0.5" />
    </svg>
  );
}

// The screen sits behind the frame picture, so it can hold anything
export function Phone({
  className = "",
  screen,
  ownBar = false,
  eager = false,
  children,
}: {
  className?: string;
  // colour behind the clock
  screen: string;
  // the screenshot has its own clock and battery
  ownBar?: boolean;
  eager?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`st-phone ${className}`} style={{ "--screen": screen, "--bar-ink": inkOn(screen) } as CSSProperties}>
      <div className="st-phone-glass">
        {!ownBar && (
          <div className="st-phone-bar" aria-hidden>
            <span>9:41</span>
            <StatusIcons />
          </div>
        )}
        <div className="st-phone-screen">{children}</div>
      </div>
      <Image
        src="/image/device-phone.png"
        alt=""
        width={900}
        height={1849}
        sizes="(min-width: 768px) 320px, 70vw"
        className="st-frame"
        {...(eager ? { loading: "eager" as const } : {})}
      />
    </div>
  );
}

export function PhoneShot({
  image,
  className,
  screen,
  ownBar,
  sizes,
  eager = false,
}: {
  image: ImageRef;
  className?: string;
  screen: string;
  ownBar?: boolean;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <Phone className={className} screen={screen} ownBar={ownBar} eager={eager}>
      <LightboxTrigger src={image.src} label={image.alt} className="h-full w-full">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
          {...(eager ? { loading: "eager" as const } : {})}
        />
      </LightboxTrigger>
    </Phone>
  );
}

export function Laptop({
  className = "",
  address,
  eager = false,
  children,
}: {
  className?: string;
  // shows a browser bar when there is one
  address?: string;
  eager?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`st-laptop ${className}`}>
      <div className="st-laptop-glass">
        {address && (
          <div className="st-browser-bar">
            <span aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <p>{address}</p>
          </div>
        )}
        <div className="st-laptop-page">{children}</div>
      </div>
      <Image
        src="/image/device-laptop.png"
        alt=""
        width={2000}
        height={1211}
        sizes="(min-width: 1280px) 1160px, 94vw"
        className="st-frame"
        {...(eager ? { loading: "eager" as const } : {})}
      />
    </div>
  );
}
