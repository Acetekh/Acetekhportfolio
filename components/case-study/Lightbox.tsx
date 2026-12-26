"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";

type Ctx = { open: (src: string) => void };
const LightboxContext = createContext<Ctx | null>(null);

type ProviderProps = {
  children: ReactNode;
  /** Colour of the Close button (one legacy page used the brand tint) */
  closeTone?: "neutral" | "brand";
};

/**
 * Full-screen image preview shared by every image on a case-study page.
 * Wrap the page in <LightboxProvider>, wrap each image in <LightboxTrigger src>.
 */
export function LightboxProvider({ children, closeTone = "neutral" }: ProviderProps) {
  const [src, setSrc] = useState<string | null>(null);
  const open = useCallback((next: string) => setSrc(next), []);
  const close = useCallback(() => setSrc(null), []);

  useEffect(() => {
    if (!src) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [src, close]);

  return (
    <LightboxContext value={{ open }}>
      {children}
      {src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded image preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center">
            <button
              type="button"
              onClick={close}
              className={`absolute -top-12 right-0 ${
                closeTone === "brand" ? "text-brand-tint" : "text-neutral-300"
              } hover:text-white text-xs font-mono uppercase tracking-wider flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full transition-all hover:border-white/20 cursor-pointer`}
            >
              <span>Close</span>
              <Icon icon="lucide:x" className="text-base" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element -- full-size preview of an arbitrary image, intrinsic size unknown */}
            <img
              src={src}
              alt="Expanded Preview"
              className="max-w-full max-h-[85vh] object-contain rounded-3xl shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
    </LightboxContext>
  );
}

type TriggerProps = {
  src: string;
  label: string;
  className?: string;
  children: ReactNode;
};

/** Clickable image frame that opens `src` in the lightbox */
export function LightboxTrigger({ src, label, className = "", children }: TriggerProps) {
  const ctx = useContext(LightboxContext);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Enlarge image: ${label}`}
      onClick={() => ctx?.open(src)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          ctx?.open(src);
        }
      }}
      className={`group relative cursor-pointer ${className}`}
    >
      {children}
    </div>
  );
}
