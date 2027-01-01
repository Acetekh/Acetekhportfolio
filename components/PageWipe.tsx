"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/content/projects";
import "./page-wipe.css";

const COVER = 520;
const HOLD = 120;
const LEAVE = 580;
// if a page takes this long, lift the sheet anyway
const GIVE_UP = 4000;

type Stage = "idle" | "cover" | "leave";

const EVENT = "page-wipe";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// for buttons that change page without a link
export function wipeTo(href: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: href }));
}

function pageName(url: URL) {
  if (url.hash === "#contact") return "Contact";
  if (url.pathname === "/") return "AceTekh";
  if (url.pathname === "/home") return "Home";
  if (url.pathname === "/projects") return "Projects";
  return projects.find((p) => p.href === url.pathname)?.title ?? "";
}

// A curved sheet sweeps up over the page when a link opens another one.
// Scroll links, new tabs, files and other sites are left alone.
export default function PageWipe() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [stage, setStage] = useState<Stage>("idle");
  const [name, setName] = useState("");
  const busy = useRef(false);
  const loading = useRef(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const open = (url: URL) => {
      if (busy.current) return;
      const href = url.pathname + url.search + url.hash;
      if (still()) return router.push(href);
      busy.current = true;
      router.prefetch(href);
      setName(pageName(url));
      setStage("cover");
      timer = setTimeout(() => startTransition(() => router.push(href)), COVER);
    };
    const onWipe = (e: Event) => open(new URL((e as CustomEvent<string>).detail, location.href));
    // on window in the capture phase, so it runs before Link does
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return;
      if (still()) return;

      e.preventDefault();
      open(url);
    };
    window.addEventListener(EVENT, onWipe);
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(EVENT, onWipe);
      window.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, [router]);

  // lift once the new page is in
  useEffect(() => {
    if (!pending && !loading.current) return;
    loading.current = pending;
    const t = setTimeout(() => setStage((s) => (s === "cover" ? "leave" : s)), pending ? GIVE_UP : HOLD);
    return () => clearTimeout(t);
  }, [pending]);

  useEffect(() => {
    if (stage !== "leave") return;
    const t = setTimeout(() => {
      busy.current = false;
      setStage("idle");
    }, LEAVE);
    return () => clearTimeout(t);
  }, [stage]);

  if (stage === "idle") return null;

  return (
    <div className="page-wipe" data-stage={stage} aria-hidden>
      <div className="page-wipe-sheet" />
      <div className="page-wipe-name">
        <span>{name}</span>
      </div>
    </div>
  );
}
