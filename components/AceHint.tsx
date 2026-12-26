"use client";

import { useEffect, useRef, useState } from "react";

export type Hint = { label: string; text: string };

type Props = {
  /** Shown when nothing with a hint is hovered */
  defaultHint: Hint;
  /** First message on load (defaults to defaultHint) */
  initialHint?: Hint;
  /** Lift the widget above a fixed bottom dock (home page) */
  aboveDock?: boolean;
  /** Optional timed nudges, e.g. [{ at: 4500, label: "Ace Hint", text: "Scroll down..." }] */
  timed?: (Hint & { at: number })[];
};

/**
 * Floating hint widget (bottom right). Scripted, no live model.
 *
 * Any element can describe itself declaratively:
 *   <a data-hint-label="Resume" data-hint="Opens my resume in a new tab">...</a>
 * Hovering it shows that hint; leaving returns to the default.
 *
 * This is the slot the planned 3D face avatar will replace.
 */
export default function AceHint({ defaultHint, initialHint, aboveDock = false, timed = [] }: Props) {
  const [hint, setHint] = useState<Hint>(initialHint ?? defaultHint);
  const [visible, setVisible] = useState(true);
  const current = useRef<Hint>(initialHint ?? defaultHint);
  const swapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function show(next: Hint) {
      if (next.label === current.current.label && next.text === current.current.text) return;
      current.current = next;
      setVisible(false);
      if (swapTimer.current) clearTimeout(swapTimer.current);
      swapTimer.current = setTimeout(() => {
        setHint(next);
        setVisible(true);
      }, 180);
    }

    function onOver(e: PointerEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-hint]");
      if (el) {
        show({ label: el.dataset.hintLabel ?? defaultHint.label, text: el.dataset.hint ?? "" });
      } else {
        show(defaultHint);
      }
    }

    const timers = timed.map((t) => setTimeout(() => show(t), t.at));
    document.addEventListener("pointerover", onOver);
    return () => {
      document.removeEventListener("pointerover", onOver);
      timers.forEach(clearTimeout);
      if (swapTimer.current) clearTimeout(swapTimer.current);
    };
    // defaultHint/timed are static per page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed right-4 sm:right-6 ${aboveDock ? "bottom-24 sm:bottom-28 z-50" : "bottom-4 sm:bottom-6 z-40"} max-w-[260px] sm:max-w-xs md:max-w-sm glass-card rounded-2xl p-2.5 sm:p-3 sm:px-4 flex items-center gap-3 border border-white/10 shadow-2xl pointer-events-none`}
    >
      <span className="relative flex items-center justify-center flex-shrink-0">
        <span className="w-2.5 h-2.5 rounded-full bg-brand-tint/70" />
        <span className="absolute w-4 h-4 rounded-full bg-brand-tint/70 animate-ping" />
      </span>
      <p
        className="text-[11px] sm:text-xs text-neutral-300 font-medium leading-relaxed transition-opacity duration-200"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <span className="text-brand-tint font-semibold">{hint.label}:</span> {hint.text}
      </p>
    </div>
  );
}
