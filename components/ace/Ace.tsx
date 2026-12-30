"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { onAce, type AceMood } from "./ace-bus";

type Nudge = { at: number; text: string };
type Props = {
  /** First thing he says after the page loads */
  greeting?: string;
  /** Extra lines at set times (ms after load) */
  nudges?: Nudge[];
  /** Sit above the fixed bottom dock on phones (home page) */
  aboveDock?: boolean;
};

/* Eye openings in the 400x400 bust image (measured from the render) */
const EYES = [
  { cx: 142.2, cy: 206.5 },
  { cx: 257.8, cy: 206.5 },
];
const RX = 39.8;
const RY = 42.5;

/** lid: 0 open .. 1 shut. tilt: brow angle (+ angry, - sad). low: lower lid rising for smiling eyes. */
const FACES: Record<AceMood, { lid: number; tilt: number; low: number; gaze?: [number, number]; red?: boolean }> = {
  idle: { lid: 0.42, tilt: 0, low: 0 },
  curious: { lid: 0.1, tilt: 0, low: 0 },
  focus: { lid: 0.28, tilt: 0, low: 0.06, gaze: [-0.7, 0.55] },
  error: { lid: 0.34, tilt: 16, low: 0, red: true },
  thinking: { lid: 0.18, tilt: -5, low: 0, gaze: [0.35, -0.95] },
  happy: { lid: 0, tilt: 0, low: 0 },
  sad: { lid: 0.36, tilt: -14, low: 0, gaze: [0, 0.8] },
  sleep: { lid: 1, tilt: 0, low: 0 },
};

/** Bubble colours per mood */
const TONES: Partial<Record<AceMood, string>> = { error: "ace-bubble--red", happy: "ace-bubble--yellow", sad: "ace-bubble--blue" };

const SLEEP_AFTER = 30000;

/**
 * Ace, the site mascot (replaces the old hint box). A 3D render with eyes drawn in code on top,
 * so he can blink, follow the cursor and change mood instantly without loading anything extra.
 *
 * Hints: any element can describe itself and Ace reads it out on hover:
 *   <a data-hint="My resume, opens in a new tab">...</a>
 * Other code can make him react with aceSay() from ./ace-bus.
 */
export default function Ace({ greeting, nudges = [], aboveDock = false }: Props) {
  const [mood, setMood] = useState<AceMood>("idle");
  const [bubble, setBubble] = useState<{ text: string; mood: AceMood } | null>(null);
  const [blink, setBlink] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pupils = useRef<(SVGGElement | null)[]>([]);
  const moodRef = useRef<AceMood>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hintOwner = useRef<Element | null>(null);

  const face = FACES[blink ? "sleep" : mood];
  const realFace = FACES[mood];

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  // Speak / change mood, then drift back to idle
  useEffect(() => {
    const important = (m: AceMood) => m === "error" || m === "thinking" || m === "happy" || m === "sad";
    const say = (m: AceMood, text: string | undefined, ms: number) => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
      setMood(m);
      setBubble(text ? { text, mood: m } : null);
      if (ms > 0)
        resetTimer.current = setTimeout(() => {
          setMood("idle");
          setBubble(null);
        }, ms);
    };

    const off = onAce((e) => say(e.mood, e.text, e.ms ?? 4500));

    // Hover hints (skipped while he is telling you something important)
    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-hint]");
      if (!el || el === hintOwner.current || important(moodRef.current)) return;
      hintOwner.current = el;
      say("curious", el.dataset.hint, e.pointerType === "mouse" ? 0 : 2600);
    };
    const onOut = (e: PointerEvent) => {
      const el = hintOwner.current;
      if (!el || (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))) return;
      hintOwner.current = null;
      if (moodRef.current === "curious") {
        if (resetTimer.current) clearTimeout(resetTimer.current);
        resetTimer.current = setTimeout(() => {
          setMood("idle");
          setBubble(null);
        }, 500);
      }
    };

    const timers: ReturnType<typeof setTimeout>[] = [];
    if (greeting) timers.push(setTimeout(() => !important(moodRef.current) && say("curious", greeting, 5200), 1400));
    nudges.forEach((n) => timers.push(setTimeout(() => moodRef.current === "idle" && say("curious", n.text, 5200), n.at)));

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    return () => {
      off();
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      timers.forEach(clearTimeout);
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
    // greeting/nudges are fixed per page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Blink every few seconds
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      t = setTimeout(() => {
        if (moodRef.current !== "sleep" && moodRef.current !== "happy") {
          setBlink(true);
          setTimeout(() => setBlink(false), 120);
        }
        next();
      }, 2600 + Math.random() * 3600);
    };
    next();
    return () => clearTimeout(t);
  }, []);

  // Eyes follow the cursor; doze off after a while with no activity
  useEffect(() => {
    let raf = 0;
    let px = 0;
    let py = 0;
    let sleepTimer = setTimeout(() => goSleep(), SLEEP_AFTER);
    function goSleep() {
      if (moodRef.current !== "idle") return;
      setMood("sleep");
      setBubble({ text: "zzz", mood: "sleep" });
    }
    const wake = () => {
      clearTimeout(sleepTimer);
      sleepTimer = setTimeout(goSleep, SLEEP_AFTER);
      if (moodRef.current === "sleep") {
        setMood("idle");
        setBubble(null);
      }
    };
    const look = () => {
      raf = 0;
      const root = rootRef.current;
      if (!root) return;
      const g = FACES[moodRef.current].gaze;
      let dx: number;
      let dy: number;
      if (g) [dx, dy] = g;
      else {
        const r = root.getBoundingClientRect();
        const vx = px - (r.left + r.width / 2);
        const vy = py - (r.top + r.height * 0.5);
        const d = Math.hypot(vx, vy) || 1;
        const pull = Math.min(1, d / 260);
        dx = (vx / d) * pull;
        dy = (vy / d) * pull;
      }
      const t = `translate(${(dx * RX * 0.38).toFixed(2)}px, ${(dy * RY * 0.3).toFixed(2)}px)`;
      pupils.current.forEach((p) => p && (p.style.transform = t));
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      wake();
      if (!raf) raf = requestAnimationFrame(look);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("keydown", wake);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(sleepTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("keydown", wake);
    };
  }, []);

  // Mood with a fixed gaze (focus, thinking, sad): point the pupils right away
  useEffect(() => {
    const g = FACES[mood].gaze;
    if (!g) return;
    const t = `translate(${(g[0] * RX * 0.38).toFixed(2)}px, ${(g[1] * RY * 0.3).toFixed(2)}px)`;
    pupils.current.forEach((p) => p && (p.style.transform = t));
  }, [mood]);

  const tone = bubble ? (TONES[bubble.mood] ?? "") : "";

  return (
    <div ref={rootRef} className={`ace ${aboveDock ? "ace--dock" : ""}`}>
      <div role="status" aria-live="polite" className={`ace-bubble ${tone} ${bubble ? "is-on" : ""}`}>
        {bubble?.text}
      </div>

      <button
        type="button"
        aria-label="Ace, the site helper. Tap to hide what he says."
        onClick={() => setBubble(null)}
        className="ace-head"
      >
        <Image src="/image/ace-hint.webp" alt="" width={400} height={400} sizes="80px" className="w-full h-full select-none" draggable={false} />
        <svg viewBox="0 0 400 400" className={`absolute inset-0 w-full h-full ${blink ? "is-blink" : ""}`} aria-hidden>
          <defs>
            <linearGradient id="ace-skin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d2a487" />
              <stop offset="1" stopColor="#e6b697" />
            </linearGradient>
            {EYES.map((e, i) => (
              <clipPath key={i} id={`ace-eye-${i}`}>
                <ellipse cx={e.cx} cy={e.cy} rx={RX - 1} ry={RY - 1} />
              </clipPath>
            ))}
          </defs>
          {EYES.map((e, i) => {
            const tilt = (i === 0 ? 1 : -1) * face.tilt;
            const lidY = e.cy - RY - 4 + face.lid * (2 * RY + 8);
            const lowY = e.cy + RY + 8 - face.low * 2 * RY;
            const L = e.cx - RX - 12;
            const R = e.cx + RX + 12;
            return (
              <g key={i} clipPath={`url(#ace-eye-${i})`}>
                <ellipse
                  cx={e.cx}
                  cy={e.cy + 5}
                  rx={RX * 0.8}
                  ry={RY * 0.78}
                  className="ace-white"
                  style={{ fill: realFace.red ? "#ffdcdc" : "#fbf7f2", opacity: mood === "happy" ? 0 : 1 }}
                />
                {/* happy: the eyes become smiling arcs (^ ^) */}
                <path
                  d={`M${e.cx - 19},${e.cy + 10} Q${e.cx},${e.cy - 16} ${e.cx + 19},${e.cy + 10}`}
                  fill="none"
                  stroke="#1b1b1f"
                  strokeWidth={8}
                  strokeLinecap="round"
                  className="ace-smile"
                  style={{ opacity: mood === "happy" ? 1 : 0 }}
                />
                <g transform={`translate(${e.cx} ${e.cy + 6})`} className="ace-fade" style={{ opacity: mood === "happy" ? 0 : 1 }}>
                  <g
                    ref={(el) => {
                      pupils.current[i] = el;
                    }}
                    className="ace-pupil"
                  >
                    <ellipse rx={12.5} ry={14.5} className="ace-iris" style={{ fill: realFace.red ? "#d1172f" : "#1b1b1f" }} />
                    <circle cx={-4.5} cy={-5.5} r={3.2} fill="#fff" />
                  </g>
                </g>
                {/* upper lid: slides down, tilts for angry / sad */}
                <g className="ace-move" style={{ transform: `rotate(${tilt}deg)`, transformOrigin: `${e.cx}px ${e.cy}px` } as CSSProperties}>
                  <g className="ace-move" style={{ transform: `translateY(${lidY}px)` }}>
                    <path d={`M${L},${-2 * RY - 30} L${R},${-2 * RY - 30} L${R},-6 Q${e.cx},10 ${L},-6 Z`} fill="url(#ace-skin)" />
                    <path d={`M${L + 14},-3 Q${e.cx},10 ${R - 14},-3`} fill="none" stroke="#3a2418" strokeOpacity={0.5} strokeWidth={2.4} strokeLinecap="round" />
                  </g>
                </g>
                {/* lower lid: rises with an arched top for smiling eyes */}
                <g className="ace-move" style={{ transform: `translateY(${lowY}px)` }}>
                  <path d={`M${L},0 Q${e.cx},-16 ${R},0 L${R},${2 * RY + 30} L${L},${2 * RY + 30} Z`} fill="url(#ace-skin)" />
                </g>
              </g>
            );
          })}
        </svg>
      </button>
    </div>
  );
}
