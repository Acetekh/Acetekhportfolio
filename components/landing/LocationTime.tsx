"use client";

import { useRef, useState } from "react";
import LiveClock from "@/components/LiveClock";
import { site } from "@/lib/site";

const DEFAULT_CITY = site.city;

/**
 * "Lagos • 04:38 PM" widget. Clicking the city asks for the visitor's position and
 * reverse-geocodes it (bigdatacloud); further clicks toggle between the two.
 */
export default function LocationTime() {
  const [label, setLabel] = useState<string>(DEFAULT_CITY);
  const detailedArea = useRef("");
  const isDetailed = useRef(false);

  function onClick() {
    if (isDetailed.current) {
      setLabel(DEFAULT_CITY);
      isDetailed.current = false;
      return;
    }
    if (detailedArea.current) {
      setLabel(detailedArea.current);
      isDetailed.current = true;
      return;
    }

    setLabel("Locating...");
    if (!("geolocation" in navigator)) {
      setLabel(DEFAULT_CITY);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude, longitude } }) => {
        try {
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
          );
          const data: { locality?: string; city?: string; principalSubdivision?: string } = await res.json();
          detailedArea.current = data.locality || data.city || data.principalSubdivision || DEFAULT_CITY;
          setLabel(detailedArea.current);
          isDetailed.current = true;
        } catch {
          setLabel(DEFAULT_CITY);
          isDetailed.current = false;
        }
      },
      () => {
        setLabel(DEFAULT_CITY);
        isDetailed.current = false;
      },
      { timeout: 5000 },
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onClick}
        data-hint-label="Location"
        data-hint="Click to detect your neighborhood"
        className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 px-2 py-1 rounded-full hover:bg-neutral-800/60 border border-transparent hover:border-neutral-700/50"
        title="Click to detect exact location"
      >
        <span>{label}</span>
      </button>
      <span className="text-neutral-600">•</span>
      <LiveClock />
      <span className="w-2 h-2 rounded-full bg-brand-tint ml-1 animate-pulse" />
    </div>
  );
}
