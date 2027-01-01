"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import { projects } from "@/content/projects";
import { media } from "@/lib/media";
import { site } from "@/lib/site";
import "./intro.css";

const PHOTO = "/image/me-portrait.png";

const SEEN = "intro-seen";
const HOLD = 4400;
const LEAVE = 2400;

type Phase = "in" | "out" | "done";

const noop = () => () => {};
const skip = () =>
  sessionStorage.getItem(SEEN) !== null || matchMedia("(prefers-reduced-motion: reduce)").matches;

type BoxProps = {
  // distance from the middle of the screen, in vw and vh
  at: [number, number];
  // same for phones, leave out to hide it there
  phone?: [number, number];
  // rotateX, rotateY, rotateZ
  tilt: [number, number, number];
  delay: number;
  className?: string;
  children: ReactNode;
};

function Box({ at, phone, tilt, delay, className = "", children }: BoxProps) {
  const style = {
    "--dx": `${at[0]}vw`,
    "--dy": `${at[1]}vh`,
    "--px": `${phone?.[0] ?? 0}vw`,
    "--py": `${phone?.[1] ?? 0}vh`,
    "--tilt": `rotateX(${tilt[0]}deg) rotateY(${tilt[1]}deg) rotateZ(${tilt[2]}deg)`,
    "--delay": `${delay}s`,
  } as CSSProperties;
  return (
    <div className={`intro-box ${phone ? "" : "is-wide-only"}`} style={style}>
      <div className="intro-drift">
        <div className={`intro-glass ${className}`}>{children}</div>
      </div>
    </div>
  );
}

function Cover({ title, name }: { title: string; name?: string }) {
  const p = projects.find((x) => x.title === title)!;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- small thumbnail */}
      <img src={media(p.image, { width: 480 })} alt="" className="intro-cover" />
      <div>
        <b>{name ?? p.title}</b>
        <span>{p.label}</span>
      </div>
    </>
  );
}

function Pill({ icon, label }: { icon: string; label: string }) {
  return (
    <>
      <Icon icon={icon} />
      <b>{label}</b>
    </>
  );
}

// Plays once per visit. The photo comes in with the boxes around it, the boxes fly out,
// then the photo settles behind the cards and stays there.
export default function Intro({ children }: { children: ReactNode }) {
  const skipped = useSyncExternalStore(noop, skip, () => false);
  const [played, setPlayed] = useState<Phase>("in");
  const phase = skipped ? "done" : played;

  useEffect(() => {
    if (phase === "done") {
      sessionStorage.setItem(SEEN, "1");
      return;
    }
    const t = setTimeout(() => setPlayed(phase === "in" ? "out" : "done"), phase === "in" ? HOLD : LEAVE);
    return () => clearTimeout(t);
  }, [phase]);

  const playing = phase !== "done";

  return (
    <div className="intro" data-phase={phase}>
      <div className="intro-stage" aria-hidden>
        {playing && (
          <div className="intro-layer">
            <Box at={[-17, -36]} phone={[-34, -13]} tilt={[4, 22, -4]} delay={0.5} className="is-row is-far">
              <Cover title="SocialLite" />
            </Box>
            <Box at={[38, 2]} tilt={[0, -28, 3]} delay={0.6} className="is-pill is-far">
              <Pill icon="logos:figma" label="Figma" />
            </Box>
            <Box at={[-41, 4]} tilt={[0, 28, 4]} delay={0.65} className="is-pill is-far">
              <Pill icon="logos:typescript-icon" label="TypeScript" />
            </Box>
            <Box at={[0, 21]} phone={[0, 19]} tilt={[0, 0, -7]} delay={0.35} className="is-ribbon">
              <svg viewBox="-330 -80 660 220">
                <path d="M-320 0A320 62 0 0 1 320 0V74A320 62 0 0 0-320 74Z" className="ribbon-back" />
              </svg>
            </Box>
          </div>
        )}

        {/* eslint-disable-next-line @next/next/no-img-element -- sized by css, must paint early */}
        <img src={media(PHOTO, { width: 1400 })} alt="" fetchPriority="high" className="intro-me" />

        {playing && (
          <div className="intro-layer">
            <Box at={[0, 21]} phone={[0, 19]} tilt={[0, 0, -7]} delay={0.35} className="is-ribbon">
              <svg viewBox="-330 -80 660 220">
                <path d="M-320 0A320 62 0 0 0 320 0V74A320 62 0 0 1-320 74Z" className="ribbon-front" />
                <path id="ribbon-line" d="M-320 46A320 62 0 0 0 320 46" fill="none" />
                <text textAnchor="middle">
                  <textPath href="#ribbon-line" startOffset="50%">
                    Frontend &amp; Mobile Developer
                  </textPath>
                </text>
              </svg>
            </Box>
            <Box at={[-31, -17]} phone={[-25, -33]} tilt={[3, 20, -4]} delay={0.25} className="is-tall has-beam">
              <Cover title="Julia Ibenacho Portfolio" name="Julia Ibenacho" />
            </Box>
            <Box at={[28, -25]} phone={[21, -37]} tilt={[-3, -20, 4]} delay={0.4} className="is-row has-beam">
              <Cover title="Plugonjerseys" />
            </Box>
            <Box at={[-30, 31]} phone={[-24, 38]} tilt={[-4, 18, 4]} delay={0.55} className="is-row">
              <Cover title="Aruna Real Estate" />
            </Box>
            <Box at={[30, 32]} phone={[22, 36]} tilt={[-4, -18, -4]} delay={0.5} className="is-row is-brand has-beam">
              <div>
                <span>Now playing</span>
                <b>Glyfa</b>
                <span>Frontend Engineer Intern</span>
              </div>
            </Box>
            <Box at={[25, 3]} phone={[24, -26]} tilt={[2, -22, -3]} delay={0.7} className="is-row is-light">
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny logo */}
              <img src={media(site.logo, { width: 120 })} alt="" className="intro-avatar" />
              <div>
                <b>Acetekh</b>
                <span>@acetekh</span>
              </div>
              <Icon icon="simple-icons:github" className="ml-auto" />
            </Box>
            <Box at={[-17, 9]} phone={[-34, 9]} tilt={[0, 16, 5]} delay={0.8} className="is-pill">
              <Pill icon="logos:react" label="React" />
            </Box>
          </div>
        )}
      </div>

      {children}
    </div>
  );
}
