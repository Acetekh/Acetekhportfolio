"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon, loadIcons } from "@iconify/react";
import { site } from "@/lib/site";
import "./dock.css";

// ink is the icon and label colour on top of the tab colour
const tabs = [
  { id: "home", label: "Lobby", icon: "solar:home-smile", color: "#ff2f6b", ink: "#ffffff" },
  { id: "projects", label: "Works", icon: "solar:folder-with-files", color: "#2a3bff", ink: "#ffffff" },
  { id: "about", label: "Who", icon: "solar:user-rounded", color: "#ffce00", ink: "#17171c" },
  { id: "services", label: "Toolkit", icon: "solar:magic-stick-3", color: "#9be815", ink: "#17171c" },
];

// every layer is positioned from these so they all line up
const SIZES = {
  small: { h: 50, tab: 40, pad: 5, gap: 7, label: 13, icon: 20 },
  large: { h: 56, tab: 46, pad: 6, gap: 8, label: 14, icon: 22 },
};
// load both icon styles up front so nothing blinks during the bounce
loadIcons(tabs.flatMap((t) => [`${t.icon}-linear`, `${t.icon}-bold`]));

const LABEL_GAP = 12;
const SAY_PAD = 18;

type Rect = { x: number; w: number };

const now = () => performance.now();
// the glide turns off CSS smooth scrolling while it runs
const setScrollBehavior = (v: string) => {
  document.documentElement.style.scrollBehavior = v;
};

function useSmall() {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 639px)");
    const on = () => setSmall(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return small;
}

// Bottom dock. Switching tabs sends the colour across as a drop that bounces into the
// new tab. Press and slide over the tabs to drag a lens, let go to pick one.
// on another page, pass its tab id and the other tabs link back to /home.
// pageHref is for pages under that tab, like a case study under Works.
export default function Dock({ page, pageHref }: { page?: string; pageHref?: string }) {
  const small = useSmall();
  const S = small ? SIZES.small : SIZES.large;
  const router = useRouter();
  const here = page ? Math.max(0, tabs.findIndex((t) => t.id === page)) : 0;

  const [active, setActive] = useState(here);
  // trails active until the drop lands
  const [lit, setLit] = useState(here);
  const litTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [labelW, setLabelW] = useState<number[]>(() => tabs.map(() => 44));
  const [sayW, setSayW] = useState(84);
  const [lens, setLens] = useState<{ over: number } | null>(null);

  const measureRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(here);
  const lockUntil = useRef(0);
  const press = useRef<{ x: number; timer: ReturnType<typeof setTimeout> | null; sliding: boolean } | null>(null);
  const suppressClick = useRef(false);
  const dropsRef = useRef<HTMLDivElement>(null);
  const lensMove = useRef({ target: 0, pos: 0, over: 0, raf: 0 });
  const glide = useRef(0);

  // measure the labels so each tab fits its word
  useLayoutEffect(() => {
    const measure = () => {
      const el = measureRef.current;
      if (!el) return;
      const spans = [...el.querySelectorAll<HTMLSpanElement>("[data-m]")];
      setLabelW(spans.slice(0, tabs.length).map((s) => Math.ceil(s.offsetWidth)));
      setSayW(Math.ceil(spans[tabs.length].offsetWidth) + SAY_PAD * 2);
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [small]);

  // layout
  const tabW = (k: number, act: number) => (k === act ? S.tab + labelW[k] + LABEL_GAP : S.tab);
  const layout = (act: number) => {
    const navX = S.h + S.gap;
    const tabRects: Rect[] = [];
    let x = navX + S.pad;
    tabs.forEach((_, k) => {
      const w = tabW(k, act);
      tabRects.push({ x, w });
      x += w;
    });
    const navW = x + S.pad - navX;
    const sayX = navX + navW + S.gap;
    return { navX, navW, sayX, total: sayX + sayW, tabRects };
  };
  const L = layout(active);
  const inner = S.h - S.pad * 2;

  // bounce
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bounceTo = useCallback(
    (to: number) => {
      const from = activeRef.current;
      if (to === from) return;
      activeRef.current = to;
      setActive(to);
      if (litTimer.current) clearTimeout(litTimer.current);
      const drop = dropRef.current;
      const trail = trailRef.current;
      if (!drop || !trail || reduced()) {
        setLit(to);
        return;
      }
      setLit(-1);
      litTimer.current = setTimeout(() => setLit(to), 640);

      const a = layout(from).tabRects[from];
      const b = layout(to).tabRects[to];
      const h = inner;
      const top = S.pad;
      const ca = a.x + a.w / 2;
      const cb = b.x + b.w / 2;
      const mid = (ca + cb) / 2;
      const ac = tabs[from].color;
      const bc = tabs[to].color;
      const frames: Keyframe[] = [
        { offset: 0, left: `${a.x}px`, width: `${a.w}px`, top: `${top}px`, height: `${h}px`, background: ac },
        // crouch
        { offset: 0.16, left: `${ca - h * 0.45}px`, width: `${h * 0.9}px`, top: `${top + h * 0.22}px`, height: `${h * 0.78}px`, background: ac },
        // jump out the top as a drop
        { offset: 0.34, left: `${ca - 9}px`, width: "18px", top: `${top - 26}px`, height: "26px", background: ac },
        // top of the arc
        { offset: 0.55, left: `${mid - 10}px`, width: "20px", top: `${top - 40}px`, height: "20px", background: bc },
        // falling, stretched
        { offset: 0.74, left: `${cb - 8}px`, width: "16px", top: `${top - 10}px`, height: "26px", background: bc },
        // splash
        { offset: 0.86, left: `${b.x - 5}px`, width: `${b.w + 10}px`, top: `${top + h * 0.16}px`, height: `${h * 0.84}px`, background: bc },
        { offset: 1, left: `${b.x}px`, width: `${b.w}px`, top: `${top}px`, height: `${h}px`, background: bc },
      ];
      const timing: KeyframeAnimationOptions = { duration: 760, easing: "cubic-bezier(0.33, 0, 0.25, 1)" };
      drop.animate(frames, timing);
      // a smaller drop just behind, the goo filter joins them
      trail.animate(
        frames.map((f) => ({ ...f, width: `${parseFloat(String(f.width)) * 0.62}px`, left: `${parseFloat(String(f.left)) + parseFloat(String(f.width)) * 0.19}px` })),
        { ...timing, delay: 30 },
      );
    },
    // layout depends on sizes and measured widths
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [S, labelW, sayW],
  );

  // scroll spy
  useEffect(() => {
    if (page) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      if (now() < lockUntil.current) return;
      const line = window.innerHeight * 0.4;
      let cur = 0;
      tabs.forEach((t, k) => {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= line) cur = k;
      });
      bounceTo(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [bounceTo, page]);

  // Slow eased scroll to a section. Stops as soon as the user scrolls.
  const glideTo = (id: string) => {
    if (page) {
      if (id === page && !pageHref) window.scrollTo({ top: 0, behavior: reduced() ? "instant" : "smooth" });
      else router.push(id === page ? pageHref! : `/home#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    cancelAnimationFrame(glide.current);
    const start = window.scrollY;
    // re-measured each frame in case the layout shifts
    const target = () => Math.max(0, el.getBoundingClientRect().top + window.scrollY);
    const dist = Math.abs(target() - start);
    lockUntil.current = Infinity;
    const done = () => {
      cancelAnimationFrame(glide.current);
      setScrollBehavior("");
      window.removeEventListener("wheel", done);
      window.removeEventListener("touchstart", done);
      lockUntil.current = now() + 150;
    };
    if (reduced() || dist < 2) {
      window.scrollTo({ top: target(), behavior: "instant" });
      done();
      return;
    }
    const dur = Math.min(1800, Math.max(900, 900 + dist * 0.15));
    setScrollBehavior("auto");
    window.addEventListener("wheel", done, { passive: true });
    window.addEventListener("touchstart", done, { passive: true });
    const t0 = now();
    const step = () => {
      const p = Math.min(1, (now() - t0) / dur);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, start + (target() - start) * e);
      if (p < 1) glide.current = requestAnimationFrame(step);
      else done();
    };
    glide.current = requestAnimationFrame(step);
  };
  useEffect(() => () => cancelAnimationFrame(glide.current), []);

  const go = (k: number) => {
    bounceTo(k);
    glideTo(tabs[k].id);
  };

  // hold and slide
  const layoutRef = useRef(L);
  useLayoutEffect(() => {
    layoutRef.current = L;
  });
  const lensW = S.tab + 18;
  const tabAt = (x: number) => {
    const rects = layoutRef.current.tabRects;
    for (let k = 0; k < rects.length; k++) if (x < rects[k].x + rects[k].w) return k;
    return rects.length - 1;
  };
  const localX = (e: PointerEvent) => {
    const r = navRef.current!.getBoundingClientRect();
    return e.clientX - r.left + layoutRef.current.navX;
  };
  // runs every frame, so it only re-renders when the lens moves onto another tab
  const placeLens = (pos: number, stretch: number) => {
    const lay = layoutRef.current;
    const w = lensW + stretch;
    const min = lay.navX + S.pad - 6;
    const max = lay.navX + lay.navW - S.pad - w + 6;
    const left = Math.min(Math.max(pos - w / 2, min), max);
    dropsRef.current?.style.setProperty("--lx", `${left}px`);
    dropsRef.current?.style.setProperty("--lw", `${w}px`);
  };
  const lensLoop = () => {
    const m = lensMove.current;
    const prev = m.pos;
    m.pos += (m.target - m.pos) * 0.3;
    placeLens(m.pos, Math.min(Math.abs(m.pos - prev) * 1.5, 16));
    m.raf = requestAnimationFrame(lensLoop);
  };
  const startLens = (x: number, pointerId: number) => {
    const m = lensMove.current;
    m.target = m.pos = x;
    m.over = tabAt(x);
    placeLens(x, 0);
    navRef.current?.setPointerCapture(pointerId);
    cancelAnimationFrame(m.raf);
    m.raf = requestAnimationFrame(lensLoop);
    setLens({ over: m.over });
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const x = localX(e);
    const id = e.pointerId;
    press.current = {
      x: e.clientX,
      sliding: false,
      timer: setTimeout(() => {
        if (!press.current) return;
        press.current.sliding = true;
        startLens(x, id);
      }, 220),
    };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p) return;
    const x = localX(e);
    if (!p.sliding && Math.abs(e.clientX - p.x) > 8) {
      if (p.timer) clearTimeout(p.timer);
      p.sliding = true;
      startLens(x, e.pointerId);
    }
    if (!p.sliding) return;
    const m = lensMove.current;
    m.target = x;
    const over = tabAt(x);
    if (over !== m.over) {
      m.over = over;
      setLens({ over });
    }
  };
  const onUp = () => {
    const p = press.current;
    press.current = null;
    if (!p) return;
    if (p.timer) clearTimeout(p.timer);
    const m = lensMove.current;
    cancelAnimationFrame(m.raf);
    if (p.sliding) {
      // ignore the click that fires right after letting go
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 0);
      const k = m.over;
      setLens(null);
      // no bounce when picking with the lens
      activeRef.current = k;
      setActive(k);
      setLit(k);
      glideTo(tabs[k].id);
    } else setLens(null);
  };
  useEffect(() => () => cancelAnimationFrame(lensMove.current.raf), []);

  // drop position
  const rest = L.tabRects[active];
  const dropStyle: CSSProperties = lens
    ? {
        // --lx and --lw are set by the lens loop
        left: "var(--lx)",
        width: "var(--lw)",
        top: S.pad - 4,
        height: inner + 8,
        background: tabs[lens.over].color,
        transition: "background 0.2s ease, top 0.2s ease, height 0.2s ease",
      }
    : {
        left: rest.x,
        width: rest.w,
        top: S.pad,
        height: inner,
        background: tabs[active].color,
        transition:
          "left 0.45s cubic-bezier(0.34, 1.4, 0.64, 1), width 0.45s cubic-bezier(0.34, 1.4, 0.64, 1), top 0.25s ease, height 0.25s ease, background 0.3s ease",
      };
  const shown = lens ? lens.over : lit;

  const geo = { "--h": `${S.h}px`, "--w": `${L.total}px` } as CSSProperties;
  const capsule = (x: number, w: number): CSSProperties => ({ left: x, width: w, height: S.h });

  return (
    <nav aria-label="Sections" className="dock" style={geo}>
      {/* for measuring label widths */}
      <div ref={measureRef} aria-hidden className="dock-measure" style={{ fontSize: S.label }}>
        {tabs.map((t) => (
          <span key={t.id} data-m>
            {t.label}
          </span>
        ))}
        <span data-m>Say hi</span>
      </div>

      <div className="dock-tilt">
        {/* white capsules, joined by the goo filter */}
        <div className="dock-goo" aria-hidden>
          <div className="dock-blob" style={capsule(0, S.h)} />
          <div className="dock-blob" style={capsule(L.navX, L.navW)} />
          <div className="dock-blob" style={capsule(L.sayX, sayW)} />
        </div>

        {/* colour drop */}
        <div ref={dropsRef} className="dock-drops" aria-hidden>
          <div ref={trailRef} className="dock-drop" style={{ ...dropStyle, opacity: 0.9 }} />
          <div
            ref={dropRef}
            className="dock-drop"
            style={{ ...dropStyle, transform: lens ? "scale(1.06)" : undefined }}
          />
        </div>

        {/* icons and labels */}
        <Link
          href="/"
          aria-label={`${site.name} home`}
          data-hint-label="Navigation"
          data-hint="Back to the start"
          className="dock-logo"
          style={capsule(0, S.h)}
        >
          <Image src={site.logo} alt="" width={28} height={27} className="w-[52%] h-auto" />
        </Link>

        <div
          ref={navRef}
          className="dock-tabs"
          style={capsule(L.navX, L.navW)}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {tabs.map((t, k) => {
            const r = L.tabRects[k];
            const on = k === shown;
            const open = k === active && k === lit && !lens;
            return (
              <button
                key={t.id}
                type="button"
                aria-current={k === active ? "true" : undefined}
                aria-label={t.label}
                onClick={() => {
                  if (suppressClick.current) {
                    suppressClick.current = false;
                    return;
                  }
                  go(k);
                }}
                className="dock-tab"
                style={{ left: r.x - L.navX, width: r.w, top: S.pad, height: inner, color: on ? t.ink : "#3f3f46" }}
              >
                <Icon icon={`${t.icon}-${on ? "bold" : "linear"}`} style={{ fontSize: S.icon }} className="shrink-0" />
                <span className="dock-label" style={{ fontSize: S.label, opacity: open ? 1 : 0, maxWidth: open ? labelW[k] + 4 : 0 }}>
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>

        <a
          href={page ? "/home#contact" : "#contact"}
          onClick={(e) => {
            e.preventDefault();
            glideTo("contact");
          }}
          className="dock-say"
          style={{ ...capsule(L.sayX, sayW), fontSize: S.label }}
        >
          <span className="dock-say-pill" style={{ inset: S.pad }}>
            Say hi
          </span>
        </a>
      </div>

      {/* blur then sharpen the alpha so nearby shapes merge */}
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <filter id="dock-goo" x="-5%" y="-40%" width="110%" height="180%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
          </filter>
          <filter id="dock-drop-goo" x="-20%" y="-60%" width="140%" height="220%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
          </filter>
        </defs>
      </svg>
    </nav>
  );
}
