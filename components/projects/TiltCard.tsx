"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MAX_TILT = 7; // degrees — kept subtle
const FLAT = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0) scale3d(1,1,1)";

/**
 * Subtle mouse-follow tilt. Skipped on touch devices (no hover) and for
 * prefers-reduced-motion. Transform is written straight to the element per frame.
 */
export default function TiltCard({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);

  useEffect(() => {
    enabled.current =
      window.matchMedia("(hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={(e) => {
        const card = ref.current;
        if (!enabled.current || !card) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = x * MAX_TILT * 2;
        const rotateX = -y * MAX_TILT * 2;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px) scale3d(1.015,1.015,1.015)`;
      }}
      onMouseLeave={() => {
        if (enabled.current && ref.current) ref.current.style.transform = FLAT;
      }}
    >
      {children}
    </div>
  );
}
