"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

type Phase = "loading" | "fading" | "done";

/**
 * Full-width fake loader: a counter rides a bar from 0 to 100% in random steps,
 * then the overlay fades out and is removed.
 * State survives Next's hidden-route <Activity>, so revisiting "/" doesn't replay it.
 */
export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const progressRef = useRef(0);

  useEffect(() => {
    if (phase === "done") return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    if (phase === "fading") {
      timers.push(setTimeout(() => setPhase("done"), 700));
      return () => timers.forEach(clearTimeout);
    }

    const interval = setInterval(() => {
      const next = Math.min(100, progressRef.current + Math.floor(Math.random() * 3) + 1);
      progressRef.current = next;
      setProgress(next);
      if (next >= 100) {
        clearInterval(interval);
        timers.push(setTimeout(() => setPhase("fading"), 400));
      }
    }, 50);

    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-100 bg-ink flex flex-col items-center justify-center transition-opacity duration-700 overflow-hidden ${
        phase === "fading" ? "opacity-0 pointer-events-none" : ""
      }`}
    >
      <div className="absolute w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-[0_0_40px_rgba(231,86,129,0.25)] bg-white p-4 sm:p-5 flex items-center justify-center z-10 animate-pulse">
        {/* eslint-disable-next-line @next/next/no-img-element -- small logo, must paint instantly */}
        <img fetchPriority="high" decoding="async" src={site.logo} alt="ACETEKH" className="w-full h-full object-contain" />
      </div>

      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-20 pointer-events-none">
        <div
          className="absolute bottom-4 -translate-x-1/2 flex items-center gap-0.5 font-mono tracking-wider transition-all duration-75 ease-out"
          style={{ left: `${progress}%` }}
        >
          <span className="text-white font-black text-xl sm:text-2xl drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]">
            {progress}
          </span>
          <span className="text-white font-bold text-sm sm:text-base opacity-80">%</span>
        </div>
        <div className="w-full h-[3px] bg-neutral-900/80 overflow-hidden relative">
          <div
            className="h-full bg-white transition-all duration-75 ease-out shadow-[0_0_20px_rgba(255,255,255,0.9)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
