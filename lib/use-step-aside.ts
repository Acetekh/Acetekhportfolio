"use client";

import { useEffect, useState } from "react";

// true while a section marked data-ace-off is on screen, floating bits use it to get out of the way
export function useStepAside() {
  const [away, setAway] = useState(false);
  useEffect(() => {
    const spots = document.querySelectorAll("[data-ace-off]");
    if (!spots.length) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setAway(seen.size > 0);
    });
    spots.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return away;
}
