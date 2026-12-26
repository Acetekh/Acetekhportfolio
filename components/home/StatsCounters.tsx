"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { target: 15, suffix: "+", label: "Projects Built" },
  { target: 2, suffix: "+", label: "Years Experience" },
  { target: 100, suffix: "%", label: "Client Satisfaction" },
];

const SPEED = 95;
const STEP_MS = 25;

/** Quick stats row; counts up once when it scrolls into view. */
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
    <div
      ref={ref}
      className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-16 max-w-3xl w-full pt-10 border-t border-white/10 wrap-break-word"
    >
      {stats.map((s, i) => (
        <div key={s.label} className="flex flex-col items-center">
          <span className="text-3xl sm:text-5xl font-black font-mono tracking-tight text-white flex items-center">
            <span>{values[i]}</span>
            <span>{s.suffix}</span>
          </span>
          <span className="text-[10px] sm:text-xs text-neutral-400 font-medium uppercase tracking-wider mt-2">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}
