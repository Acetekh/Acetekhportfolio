/** Lets any part of the site make Ace react, e.g. the contact form telling him an email is wrong. */
export type AceMood = "idle" | "curious" | "focus" | "error" | "thinking" | "happy" | "sad" | "sleep";

export type AceEvent = {
  mood: AceMood;
  /** What he says. Leave out for a face change only. */
  text?: string;
  /** How long the mood and bubble last (ms). 0 keeps them until the next event. Default 4500. */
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
