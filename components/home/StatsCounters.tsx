"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { target: 15, suffix: "+", label: "Projects Built" },
  { target: 2, suffix: "+", label: "Years Experience" },
  { target: 4, suffix: "", label: "Live Sites" },
];

const SPEED = 95;
const STEP_MS = 25;

// counts up once when it scrolls into view
export default function StatsCounters() {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState(() => stats.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const run = () => {
      stats.forEach(({ target }, i) => {
        const increment = Math.max(1, Math.ceil(target / SPEED));
        let count = 0;
        const step = () => {
          count += increment;
          const value = count < target ? count : target;
          setValues((v) => v.map((old, j) => (j === i ? value : old)));
          if (count < target) timers.push(setTimeout(step, STEP_MS));
        };
        step();
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-3 border-y border-white/15 py-4">
      {stats.map((s, i) => (
        <div key={s.label} className="flex flex-col items-center text-center">
          <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
            {values[i]}
            {s.suffix}
          </span>
          <span className="text-[11px] sm:text-xs text-neutral-300 mt-0.5">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
