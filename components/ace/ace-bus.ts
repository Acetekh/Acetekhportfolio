// lets any part of the site make Ace react
export type AceMood = "idle" | "curious" | "focus" | "error" | "thinking" | "happy" | "sad" | "sleep";

export type AceEvent = {
  mood: AceMood;
  // leave out to only change his face
  text?: string;
  // ms, 0 keeps it until the next one, default 4500
  ms?: number;
};

const target = typeof window === "undefined" ? null : new EventTarget();

export function aceSay(e: AceEvent) {
  target?.dispatchEvent(new CustomEvent<AceEvent>("ace", { detail: e }));
}

export function onAce(fn: (e: AceEvent) => void) {
  const h = (ev: Event) => fn((ev as CustomEvent<AceEvent>).detail);
  target?.addEventListener("ace", h);
  return () => target?.removeEventListener("ace", h);
}
