"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { Icon } from "@iconify/react";
import { site } from "@/lib/site";
import "./footer.css";

// used in the prerendered html, the browser swaps in the real year
const BUILD_YEAR = 2026;
const noopSubscribe = () => () => {};

type Key = { t: string; w?: number; kind?: "name" | "mod" | "sym" | "space" | "icon"; k?: string; icon?: string };

const name = (s: string): Key[] => s.split("").map((t) => ({ t, kind: "name", k: t.toLowerCase() }));
const words = (s: string): Key[] => s.split(",").map((t) => ({ t }));
const syms = (s: string): Key[] => s.split(" ").map((t) => ({ t, kind: "sym", k: t }));
const mod = (t: string, w: number, k?: string): Key => ({ t, w, kind: "mod", k });
const icon = (t: string, name: string, k?: string, w?: number): Key => ({ t, icon: name, kind: "icon", k, w });

// the short row on top, like the media keys on a mac
const esc = mod("esc", 1.5, "Escape");
const back = icon("Previous", "lucide:skip-back", "MediaTrackPrevious");
const play = icon("Play", "mdi:play-pause", "MediaPlayPause");
const next = icon("Next", "lucide:skip-forward", "MediaTrackNext");
const mute = icon("Mute", "lucide:volume-x", "AudioVolumeMute");
const quieter = icon("Volume down", "lucide:volume-1", "AudioVolumeDown");
const louder = icon("Volume up", "lucide:volume-2", "AudioVolumeUp");
const lock = icon("Lock", "lucide:fingerprint", undefined, 1.5);

// the labels on the keys, k is the real key that presses it
const FULL: Key[][] = [
  [
    esc,
    icon("Brightness down", "lucide:sun-dim"),
    icon("Brightness up", "lucide:sun"),
    icon("Mission control", "lucide:layout-grid"),
    icon("Search", "lucide:search"),
    icon("Mic", "lucide:mic"),
    icon("Focus", "lucide:moon"),
    back,
    play,
    next,
    mute,
    quieter,
    louder,
    lock,
  ],
  [
    mod("tab", 1.5),
    ...words("React,Type Script,Java Script,Tailwind,HTML,CSS,UI/UX,Figma,Mongo,Postgres,MySQL,Firebase"),
    { t: "Supabase", w: 1.5 },
  ],
  [mod("caps lock", 1.75, "CapsLock"), ...syms("{ <"), ...name("ACETEKH"), ...syms("/> }"), mod("return", 2.25, "Enter")],
  [
    mod("shift", 2.25, "Shift"),
    ...words("Docker,GitHub,Jira,God,faith,clarity,focus,nonstop,grace,create"),
    mod("shift", 2.75, "Shift"),
  ],
  [
    mod("ctrl", 1.25, "Control"),
    mod("alt", 1.25, "Alt"),
    mod("cmd", 1.25),
    { t: "back to top", w: 6.25, kind: "space" },
    mod("cmd", 1.25),
    mod("alt", 1.25, "Alt"),
    mod("fn", 1.25),
    mod("ctrl", 1.25, "Control"),
  ],
];
const SMALL: Key[][] = [
  [esc, back, play, next, mute, quieter, louder, lock],
  words("React,TS,JS,TW,HTML,CSS,UX,Fig,Git"),
  words("Mongo,PG,SQL,Supa,Fire,Dock,Jira,API,grace"),
  [...syms("<"), ...name("ACETEKH"), ...syms("/>")],
  [
    { t: "God", w: 1.5 },
    { t: "clarity", w: 2 },
    { t: "nonstop", w: 2 },
    { t: "focus", w: 1.75 },
    { t: "faith", w: 1.75 },
  ],
  [mod("fn", 1.5), { t: "back to top", w: 6, kind: "space" }, mod("ctrl", 1.5, "Control")],
];

// lights the board up when it comes into view, presses keys on tap and when you type
function setup(root: HTMLElement) {
  const all = Array.from(root.querySelectorAll<HTMLElement>(".kf-k"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timers: ReturnType<typeof setTimeout>[] = [];
  let on = false;
  const later = (f: () => void, ms: number) => {
    timers.push(setTimeout(f, ms));
  };
  const visible = () => all.filter((k) => k.offsetParent !== null);
  const mid = (k: HTMLElement) => {
    const r = k.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const tap = (k: HTMLElement) => {
    k.classList.add("dn");
    setTimeout(() => k.classList.remove("dn"), 130);
  };
  const toTop = () => window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });

  // a soft ring of light runs out from any key you press
  const ripple = (from: HTMLElement) => {
    if (calm || !on) return;
    const [x, y] = mid(from);
    const u = from.offsetHeight;
    for (const k of visible()) {
      const [a, b] = mid(k);
      const d = Math.hypot(a - x, b - y) / u;
      if (d < 4.5) {
        setTimeout(() => {
          k.classList.add("hot");
          setTimeout(() => k.classList.remove("hot"), 170);
        }, d * 62);
      }
    }
  };

  // ACETEKH types itself first, then the light spreads out from the middle of the name
  const lightUp = () => {
    on = true;
    const keys = visible();
    const letters = keys.filter((k) => k.dataset.name);
    const rest = keys.filter((k) => !k.dataset.name);
    if (calm || !letters.length) {
      keys.forEach((k) => k.classList.add("lit"));
      root.classList.add("on");
      return;
    }
    letters.forEach((k, i) =>
      later(() => {
        k.classList.add("lit");
        tap(k);
      }, 250 + i * 135),
    );
    const t0 = 250 + letters.length * 135 + 160;
    const [cx, cy] = mid(letters[3]);
    const u = letters[0].offsetHeight;
    later(() => root.classList.add("on"), t0);
    rest.forEach((k) => {
      const [x, y] = mid(k);
      later(() => k.classList.add("lit"), t0 + (Math.hypot(x - cx, (y - cy) * 1.6) / u) * 75);
    });
  };
  const dark = () => {
    on = false;
    timers.forEach(clearTimeout);
    timers = [];
    root.classList.remove("on");
    all.forEach((k) => k.classList.remove("lit", "dn", "hot"));
  };

  const io = new IntersectionObserver(
    ([e]) => {
      if (e.intersectionRatio >= 0.45 && !on) lightUp();
      else if (e.intersectionRatio === 0 && on) dark();
    },
    { threshold: [0, 0.45] },
  );
  io.observe(root.querySelector(".kf-case")!);

  const keyOf = (e: Event) => (e.target as HTMLElement).closest<HTMLElement>(".kf-k");
  const down = (e: Event) => {
    const k = keyOf(e);
    if (k) {
      k.classList.add("dn");
      ripple(k);
    }
  };
  const up = () => all.forEach((k) => k.classList.remove("dn"));
  const click = (e: Event) => {
    const k = keyOf(e);
    if (k?.dataset.space) {
      tap(k);
      setTimeout(toTop, 180);
    }
  };
  // real typing presses the matching keys, but never while someone fills in a form
  const type = (e: KeyboardEvent) => {
    if (!on || e.repeat || (e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const hit = visible().filter((k) => k.dataset.k && k.dataset.k === key);
    hit.forEach(tap);
    if (hit[0]) ripple(hit[0]);
  };

  root.addEventListener("pointerdown", down);
  root.addEventListener("click", click);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  addEventListener("keydown", type);
  return () => {
    io.disconnect();
    dark();
    root.removeEventListener("pointerdown", down);
    root.removeEventListener("click", click);
    removeEventListener("pointerup", up);
    removeEventListener("pointercancel", up);
    removeEventListener("keydown", type);
  };
}

function cap(key: Key, id: string) {
  const style = { "--w": key.w ?? 1 } as CSSProperties;
  const inside = (
    <span className="kf-c">
      <span className="kf-s" />
      <span className="kf-t">
        {key.icon ? <Icon icon={key.icon} aria-hidden /> : key.t}
        {key.kind === "space" && (
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 17V3M4 9l6-6 6 6" />
          </svg>
        )}
      </span>
    </span>
  );
  if (key.kind === "space") {
    return (
      <button
        key={id}
        type="button"
        className="kf-k"
        style={style}
        data-space="1"
      >
        {inside}
      </button>
    );
  }
  return (
    <span
      key={id}
      className="kf-k"
      style={style}
      aria-hidden="true"
      data-k={key.k}
      data-name={key.kind === "name" ? "1" : undefined}
      data-mod={key.kind === "mod" ? "1" : undefined}
      data-sym={key.kind === "sym" ? "1" : undefined}
      data-icon={key.kind === "icon" ? "1" : undefined}
    >
      {inside}
    </span>
  );
}

export default function Footer() {
  const year = useSyncExternalStore(noopSubscribe, () => new Date().getFullYear(), () => BUILD_YEAR);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (root.current) return setup(root.current);
  }, []);

  return (
    <footer ref={root} className="kf" data-ace-off>
      <div className="kf-in">
        <div className="kf-case">
          <div className="kf-plate kf-full">
            {FULL.map((row, y) => (
              <div className={`kf-row${y === 0 ? " kf-fn" : ""}`} key={y}>
                {row.map((k, x) => cap(k, `${y}-${x}`))}
              </div>
            ))}
          </div>
          <div className="kf-plate kf-small">
            {SMALL.map((row, y) => (
              <div className={`kf-row${y === 0 ? " kf-fn" : ""}`} key={y}>
                {row.map((k, x) => cap(k, `s${y}-${x}`))}
              </div>
            ))}
          </div>
          <div className="kf-txt">
            <span>
              © {year} {site.name}. All rights reserved.
            </span>
            <span>Lagos, Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
