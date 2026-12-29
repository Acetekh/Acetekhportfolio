"use client";

import { useEffect, useRef, useState, type ElementType, type ComponentPropsWithoutRef } from "react";

type Props<T extends ElementType> = {
  as?: T;
  /** Stagger delay in ms (e.g. index * 90 inside a list) */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Fades + slides children up when they scroll into view (styles: .reveal in globals.css).
 * Replaces the legacy `.reveal` + `data-reveal-group` script.
 */
export default function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  className,
  style,
  ...rest
}: Props<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);
  // Kept in state (not classList) so React re-renders that change className don't drop it
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? " is-visible" : ""} ${className ?? ""}`}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}
      {...rest}
    />
  );
}
