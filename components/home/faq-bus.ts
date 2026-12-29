/** Tiny event bus so the question list (right) and the 3D pile (left) can talk without sharing state. */
export type FaqEvent =
  /** The hand let go of card i */
  | { type: "drop"; i: number }
  /** Question i opened, or null when all are closed */
  | { type: "open"; i: number | null }
  /** Someone tapped the object for question i in the pile */
  | { type: "select"; i: number };

const target = typeof window === "undefined" ? null : new EventTarget();

export function emitFaq(e: FaqEvent) {
  target?.dispatchEvent(new CustomEvent<FaqEvent>("faq", { detail: e }));
}

export function onFaq(fn: (e: FaqEvent) => void) {
  const h = (ev: Event) => fn((ev as CustomEvent<FaqEvent>).detail);
  target?.addEventListener("faq", h);
  return () => target?.removeEventListener("faq", h);
}
