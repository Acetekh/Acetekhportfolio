// lets the FAQ list and the 3D pile talk to each other
export type FaqEvent =
  | { type: "drop"; i: number }
  // null when everything is closed
  | { type: "open"; i: number | null }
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
