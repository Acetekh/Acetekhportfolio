// slow eased scroll to a point, stops as soon as the user scrolls
export function glideTo(end: number, frame: { current: number }) {
  cancelAnimationFrame(frame.current);
  const html = document.documentElement;
  const start = window.scrollY;
  const done = () => {
    cancelAnimationFrame(frame.current);
    html.style.scrollBehavior = "";
    window.removeEventListener("wheel", done);
    window.removeEventListener("touchstart", done);
  };
  html.style.scrollBehavior = "auto";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, end);
    done();
    return;
  }
  const dur = Math.min(1800, Math.max(900, 900 + Math.abs(end - start) * 0.15));
  window.addEventListener("wheel", done, { passive: true });
  window.addEventListener("touchstart", done, { passive: true });
  const t0 = performance.now();
  const step = () => {
    const p = Math.min(1, (performance.now() - t0) / dur);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    window.scrollTo(0, start + (end - start) * e);
    if (p < 1) frame.current = requestAnimationFrame(step);
    else done();
  };
  frame.current = requestAnimationFrame(step);
}
