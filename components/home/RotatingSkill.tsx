"use client";

import { useEffect, useState } from "react";

const skills = ["FRONTEND DEV", "UI/UX DESIGNER", "REACT NATIVE DEV"];

// out: fade up and away; below: parked under the line (invisible); in: settled
type Phase = "in" | "out" | "below";

const phaseClass: Record<Phase, string> = {
  in: "translate-y-0 opacity-100",
  out: "-translate-y-4 opacity-0",
  below: "translate-y-4 opacity-0",
};

export default function RotatingSkill() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const id = setInterval(() => {
      setPhase("out");
      timers.push(
        setTimeout(() => {
          setIndex((i) => (i + 1) % skills.length);
          setPhase("below");
          timers.push(setTimeout(() => setPhase("in"), 50));
        }, 400),
      );
    }, 2800);
    return () => {
      clearInterval(id);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <span
      className={`text-4xl sm:text-6xl md:text-7xl lg:text-8xl whitespace-nowrap font-black tracking-tighter uppercase text-white transition-all duration-500 block ${phaseClass[phase]}`}
    >
      {skills[index]}
    </span>
  );
}
