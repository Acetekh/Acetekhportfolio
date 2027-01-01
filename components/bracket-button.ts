// shared look for the corner bracket buttons, padding is set where they're used
const base = "relative group inline-flex items-center justify-center backdrop-blur-md border transition-all duration-300";

export const bracketButton = `${base} bg-white/3 hover:bg-white/8 border-white/10`;
export const bracketButtonBrand = `${base} bg-brand/50 hover:bg-brand/70 border-brand-tint/30`;
// for light pages
export const bracketButtonInk = `${base} bg-black/3 hover:bg-black/8 border-black/15`;
const label = "text-xs font-mono tracking-[0.15em] uppercase font-semibold flex items-center gap-2 whitespace-nowrap";
export const bracketLabel = `${label} text-white`;
export const bracketLabelInk = `${label} text-neutral-900`;
