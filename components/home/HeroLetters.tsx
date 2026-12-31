"use client";

import { useEffect, useRef, useState } from "react";

// The plain name shows straight away and fades out once the first 3D letter drops in.
// three.js loads in its own chunk after the page is up, so it never holds up the first paint.
export default function HeroLetters() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    let letters: { dispose: () => void } | null = null;

    import("./hero-letters/letters").then(({ makeLetters }) => {
      if (cancelled) return;
      letters = makeLetters(canvas, {
        calm: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        small: Math.min(window.innerWidth, window.innerHeight) < 600,
        onReady: () => setReady(true),
      });
    });

    return () => {
      cancelled = true;
      letters?.dispose();
    };
  }, []);

  return (
    <>
      <h1
        className={`absolute inset-0 flex items-center justify-center text-6xl sm:text-8xl font-black tracking-tight text-white transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        AceTekh
      </h1>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="AceTekh in 3D: bubble A, cloud c, balloon e, gold T, puffer e, fur k and twisted wool h"
        data-hint="Tap each letter, they all do something different"
        className="absolute inset-0 w-full h-full block touch-pan-y"
      />
    </>
  );
}
