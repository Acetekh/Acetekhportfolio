"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import GlossTile from "./GlossTile";
import { featured, more, type Tool } from "./stack-data";
import { buildWeb, type Fiber, type Rect, type Web } from "./web-geometry";

/* Scroll timeline, as progress (0 to 1) through the pinned section:
   hand slides in relaxed, opens to aim, fires, then the web shoots and catches the tiles. */
const HAND_IN: [number, number] = [0, 0.16];
const TO_AIM: [number, number] = [0.17, 0.22];
const TO_SHOOT: [number, number] = [0.26, 0.29];
const MAIN: [number, number] = [0.3, 0.5];
const BRANCH_START = 0.47;
const BRANCH_STEP = 0.05;
const BRANCH_LEN = 0.17;
const WRAP_LEN = 0.08;
const branchAt = (i: number) => BRANCH_START + i * BRANCH_STEP;
const landAt = (i: number) => branchAt(i) + BRANCH_LEN;

const TILT = [-6, 5, -3, 6, -4, 4];

// Where the web leaves the shooting hand: tips of the folded middle and ring fingers (image is 1144 x 720)
const FIRE_AT = { x: 858 / 1144, y: 393 / 720 };
// Phones only: same left hand as desktop, tilted down so it reaches in from the top left and fires onto the tiles
const MOBILE_TILT = 40;
const POSES = ["/image/stack-hand-1.png", "/image/stack-hand-2.png", "/image/stack-hand-3.png"];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(REDUCED);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/** Layout position inside `root`, ignoring transforms (tiles are mid-animation when measured) */
function rectIn(el: HTMLElement, root: HTMLElement): Rect {
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

/** One fiber plus a faint shadow line under it. Drawn shadows instead of a CSS filter:
    a filter would be recalculated on every scroll frame, this costs nothing extra. */
function Strand({ f, a, b, motion }: { f: Fiber; a: number; b: number; motion: boolean }) {
  const dash = {
    "data-a": a,
    "data-b": b,
    pathLength: 1,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeDasharray: motion ? "1 1" : undefined,
    strokeDashoffset: motion ? 1 : undefined,
  };
  return (
    <>
      <path d={f.d} {...dash} stroke="rgb(0 0 0 / 0.16)" strokeWidth={f.w + 0.9} transform="translate(0 1.3)" />
      <path d={f.d} {...dash} stroke={f.c} strokeWidth={f.w} />
    </>
  );
}

export default function StackWeb() {
  // Server and reduced-motion users get the finished layout with no pinning
  const motion = useSyncExternalStore(subscribe, () => !window.matchMedia(REDUCED).matches, () => false);

  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const frontRef = useRef<SVGSVGElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const popRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [web, setWeb] = useState<Web | null>(null);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState(false);

  const flip = (name: string) => setFlipped((f) => ({ ...f, [name]: !f[name] }));

  // Measure tiles and rebuild the web whenever the stage changes size
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const els = tileRefs.current;
      const hand = handRef.current;
      if (!hand || els.length < featured.length + 1 || els.some((el) => !el)) return;
      const rects = els.map((el) => rectIn(el!, stage));
      // Same breakpoint as the CSS (md, on the viewport), not the stage width. Phones get the corner hand.
      const wide = window.matchMedia("(min-width: 768px)").matches;
      // Place the hand so its fingertips sit where the web should start
      const hw = hand.offsetWidth;
      const hh = hand.offsetHeight;
      let origin;
      if (wide) {
        const fireY = stage.offsetHeight * 0.58;
        hand.style.top = `${fireY - hh * FIRE_AT.y}px`;
        origin = { x: hand.offsetLeft + hw * FIRE_AT.x, y: fireY };
      } else {
        // Fingertip offset from the hand's centre after rotate(MOBILE_TILT)
        const t = (MOBILE_TILT * Math.PI) / 180;
        const dx = (FIRE_AT.x - 0.5) * hw;
        const dy = (FIRE_AT.y - 0.5) * hh;
        const ox = dx * Math.cos(t) - dy * Math.sin(t);
        const oy = dx * Math.sin(t) + dy * Math.cos(t);
        const fireY = Math.min(...rects.map((r) => r.y)) - 70;
        hand.style.top = `${fireY - oy - hh / 2}px`;
        origin = { x: hand.offsetLeft + hw / 2 + ox, y: fireY };
      }
      setWeb(buildWeb({ w: stage.offsetWidth, h: stage.offsetHeight, origin, rects, wide }));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [motion]);

  // Drive the strands and tiles from scroll position
  useEffect(() => {
    const track = trackRef.current;
    const svg = svgRef.current;
    const front = frontRef.current;
    if (!track || !svg || !front || !web) return;
    const all = [...svg.querySelectorAll<SVGPathElement>("path[data-a]"), ...front.querySelectorAll<SVGPathElement>("path[data-a]")];
    const paths = all.map((el) => ({
      el,
      a: Number(el.dataset.a),
      b: Number(el.dataset.b),
    }));
    const pops = popRefs.current;
    const hand = handRef.current;

    if (!motion) {
      pops.forEach((el) => el?.style.setProperty("--t", "1"));
      return;
    }

    let raf = 0;
    let lastP = -1;
    const update = () => {
      raf = 0;
      const total = track.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp(-track.getBoundingClientRect().top / total) : 1;
      // Above or below the section progress sits at 0 or 1: nothing to redraw
      if (p === lastP) return;
      lastP = p;
      for (const { el, a, b } of paths) el.style.strokeDashoffset = String(1 - ease(seg(p, a, b)));
      if (hand) {
        const aim = seg(p, ...TO_AIM);
        const shoot = seg(p, ...TO_SHOOT);
        hand.style.setProperty("--hs", String(ease(seg(p, ...HAND_IN))));
        // Each new pose fades in on top; the old one fades out over the second half so there's no see-through gap
        hand.style.setProperty("--o1", String(1 - seg(aim, 0.5, 1)));
        hand.style.setProperty("--o2", String(Math.min(aim, 1 - seg(shoot, 0.5, 1))));
        hand.style.setProperty("--o3", String(shoot));
      }
      pops.forEach((el, i) => el?.style.setProperty("--t", String(ease(seg(p, landAt(i) - 0.05, landAt(i) + 0.05)))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [web, motion]);

  function toggleMore() {
    setOpen((o) => !o);
    if (!open) requestAnimationFrame(() => moreRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function popStyle(i: number): CSSProperties {
    const from = web?.pop[i];
    return {
      "--rot": `${TILT[i]}deg`,
      "--dx": `${from?.x ?? 0}px`,
      "--dy": `${from?.y ?? 0}px`,
    } as CSSProperties;
  }

  const tile = (tool: Tool, i: number) => (
    <GlossTile
      key={tool.name}
      tool={tool}
      flipped={!!flipped[tool.name]}
      onFlip={() => flip(tool.name)}
      className="stack-pop"
      style={popStyle(i)}
      tileRef={(el) => {
        tileRefs.current[i] = el;
      }}
      wrapRef={(el) => {
        popRefs.current[i] = el;
      }}
    />
  );

  const moreIndex = featured.length;
  const moreTile = (
    <div
      key="more"
      ref={(el) => {
        popRefs.current[moreIndex] = el;
      }}
      className="stack-pop relative flex flex-col items-center"
      style={popStyle(moreIndex)}
    >
      <div
        ref={(el) => {
          tileRefs.current[moreIndex] = el;
        }}
        className="relative size-(--tile)"
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls="stack-more"
          onClick={toggleMore}
          className="gloss flex-col cursor-pointer"
          style={{ "--bg": "#66001f" } as CSSProperties}
        >
          <span className="relative z-10 text-white font-bold text-[calc(var(--tile)*0.26)] leading-none">
            {open ? <Icon icon="lucide:minus" /> : `+${more.length}`}
          </span>
          <span className="relative z-10 mt-1 text-white/80 text-[11px] font-mono uppercase tracking-wider">
            {open ? "less" : "more"}
          </span>
        </button>
      </div>
      <span className="mt-3 text-xs font-medium text-neutral-700">{open ? "Show less" : "View more"}</span>
    </div>
  );

  // Phones: 3 columns, 2 rows. Desktop: 2 staggered columns (stagger offsets live in home.css)
  const items = [...featured.map(tile), moreTile];

  return (
    <section className="stack-white relative z-10 [clip-path:inset(0_-100vmax)]">
      <div ref={trackRef} className={motion ? "h-[300vh] md:h-[340vh]" : ""}>
        <div
          ref={stageRef}
          className={`relative flex flex-col ${motion ? "sticky top-0 h-svh" : "pb-16 min-h-[720px]"}`}
        >
          <div className="relative z-10 text-center pt-24 lg:pt-28">
            <span className="text-xs uppercase font-mono tracking-widest text-neutral-500">My Stack</span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0a0a0a] mt-2">
              The Stack Behind <span className="text-neutral-500">My Work</span>
            </h2>
          </div>

          {/* Bottom padding keeps the tiles clear of the dock */}
          <div className="relative z-10 grow flex items-center justify-center md:justify-end md:pr-[10%] pb-28 md:pb-36 pt-24 md:pt-0 [--tile:clamp(72px,11svh,100px)] md:[--tile:clamp(76px,11svh,128px)]">
            <div className="stack-cluster grid grid-cols-3 md:grid-cols-2 gap-x-4 sm:gap-x-8 md:gap-x-10 gap-y-5">{items}</div>
          </div>

          <div
            ref={handRef}
            className="stack-hand absolute left-[calc((100%_-_100vw)/2)] w-[min(54vw,300px)] md:w-[min(44vw,620px)] aspect-[1144/720] z-10 pointer-events-none"
            style={{ "--hand-tilt": `${MOBILE_TILT}deg` } as CSSProperties}
          >
            {POSES.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt=""
                width={1144}
                height={720}
                sizes="(min-width: 768px) min(44vw, 620px), min(54vw, 300px)"
                draggable={false}
                className={`stack-pose stack-pose-${i + 1} absolute inset-0 w-full h-full select-none`}
              />
            ))}
          </div>

          {web && (
            <>
              {/* Main strand and branches run behind the tiles */}
              <svg
                ref={svgRef}
                viewBox={`0 0 ${web.w} ${web.h}`}
                className="stack-strands absolute inset-0 w-full h-full overflow-visible pointer-events-none z-0"
                aria-hidden
              >
                {web.main.map((f, k) => (
                  <Strand key={`m${k}`} f={f} a={MAIN[0]} b={MAIN[1]} motion={motion} />
                ))}
                {web.branches.map((fibers, i) =>
                  fibers.map((f, k) => (
                    <Strand key={`b${i}-${k}`} f={f} a={branchAt(i)} b={landAt(i)} motion={motion} />
                  )),
                )}
              </svg>
              {/* Webbing wraps over the front of each tile */}
              <svg
                ref={frontRef}
                viewBox={`0 0 ${web.w} ${web.h}`}
                className="stack-strands absolute inset-0 w-full h-full overflow-visible pointer-events-none z-20"
                aria-hidden
              >
                {web.wraps.map((fibers, i) => (
                  // Strands thin out over a flipped tile so the text on its back stays readable
                  <g
                    key={`w${i}`}
                    className="transition-opacity duration-500"
                    opacity={featured[i] && flipped[featured[i].name] ? 0.2 : 1}
                  >
                    {fibers.map((f, k) => (
                      <Strand key={k} f={f} a={landAt(i)} b={landAt(i) + WRAP_LEN} motion={motion} />
                    ))}
                  </g>
                ))}
              </svg>
            </>
          )}
        </div>
      </div>

      <div
        ref={moreRef}
        id="stack-more"
        inert={!open}
        className={`grid scroll-mt-24 transition-[grid-template-rows] duration-700 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-8 max-w-4xl mx-auto pt-10 pb-24 px-2 [--tile:88px] sm:[--tile:100px]">
            {more.map((tool) => (
              <GlossTile key={tool.name} tool={tool} flipped={!!flipped[tool.name]} onFlip={() => flip(tool.name)} />
            ))}
          </div>
        </div>
      </div>
      <div className="h-12" />
    </section>
  );
}
