"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Brackets from "@/components/Brackets";
import { bracketButton, bracketButtonBrand, bracketLabel } from "@/components/bracket-button";
import "./not-found.css";

type Scene = { again: () => void; destroy: () => void };

// the text shows straight away, three.js loads after in its own chunk
export default function NotFound404() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("./scene").then(({ mount404 }) => {
      if (!cancelled) scene.current = mount404(canvasRef.current);
    });
    return () => {
      cancelled = true;
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  return (
    <main className="nf">
      <div className="nf-frost" aria-hidden />
      <canvas
        ref={canvasRef}
        className="nf-stage"
        role="img"
        aria-label="404 in 3D: two glossy white dripping 4s with a red 0 frozen in an ice block, and six fuzzy characters"
      />
      <div className="nf-top">
        <div>
          <h1>This page melted.</h1>
          <p>The link is broken or the page moved. Poke around, then head home.</p>
        </div>
        <div className="nf-act">
          <button type="button" onClick={() => scene.current?.again()} className={`${bracketButton} h-12 px-5 cursor-pointer`}>
            <Brackets />
            <span className={bracketLabel}>Drop them again</span>
          </button>
          <Link href="/home" className={`${bracketButtonBrand} h-12 px-5`}>
            <Brackets color="border-brand-tint" />
            <span className={bracketLabel}>Take me home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
