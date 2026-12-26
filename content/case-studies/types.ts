/**
 * Data model for the /projects/[slug] case-study pages.
 *
 * Text conventions
 * - `Rich` strings may contain `**bold**` spans; they render as <strong class="text-white">.
 *   (Legacy inline <strong> inside paragraphs and the literal `**...**` markers some
 *   pages had both map to this.) Everything else is plain text, rendered verbatim.
 * - `ListItem` is a bullet / token line: an optional bold lead-in ("Top Notes:")
 *   followed by the rest of the sentence.
 */
export type Rich = string;

export type ListItem = {
  /** Bold lead-in, rendered as <strong> followed by a space */
  lead?: string;
  text: Rich;
};

export type ImageRef = {
  /** "/image/x.png" (public/) or a res.cloudinary.com URL */
  src: string;
  alt: string;
};

/** Image shown at its natural aspect ratio (h-auto), so its pixel size is needed */
export type SizedImage = ImageRef & { width: number; height: number };

/**
 * Visual knobs that differ between the two legacy families of case-study pages
 * ("classic" pages with a testimonial, "showcase" pages with a design-tokens block).
 * Every page sets all of them explicitly so the port stays 1:1.
 */
export type CaseStudyLook = {
  /** Top margin of <main>: none | mt-10 | mt-16 */
  mainOffset: "none" | "md" | "lg";
  /** Hero vertical rhythm: space-y-6 | space-y-8 */
  heroSpacing: "6" | "8";
  /** Metadata cards: flat (no shadow, space-y-1) | shadow (shadow-xl, space-y-2) | shadow-tight (shadow-xl, space-y-1) */
  metaCard: "flat" | "shadow" | "shadow-tight";
  /** Padding above the main mockup: pt-4 | pt-6 */
  mockupPad: "4" | "6";
  /** Beats container: loose (py-16 space-y-24) | compact (py-8 space-y-20) */
  beatsSpacing: "loose" | "compact";
  /** Colour of the "01 / Problem" labels */
  beatLabel: "neutral" | "brand";
  /** Colour of the lightbox Close button */
  lightboxClose: "neutral" | "brand";
};

export type EyebrowTone = "neutral" | "mulberry" | "blue" | "pink" | "orange";

export type Mockup =
  /** Fixed frame (h-[300px] sm:h-[400px]) showing the top of a taller cover image (h-[600px] sm:h-[crop]) */
  | { kind: "cropped"; image: ImageRef; crop: "600" | "680" | "690" }
  /** Bordered banner: lg = h-[340px] sm:h-[500px], md = h-[320px] sm:h-[480px] */
  | { kind: "banner"; image: ImageRef; height: "lg" | "md"; objectTop: boolean }
  /** Row of phone screens at natural height */
  | { kind: "gallery"; columns: 4 | 5; images: SizedImage[] };

export type Swatch = {
  name: string;
  /** Hex as written in the legacy label, e.g. "#8E5A82" */
  hex: string;
  usage: string;
  /** Swatch fill opacity (legacy `bg-[#121212]/90`), default 1 */
  alpha?: number;
  /** Swatch border: border-white/10 | border-white/20 */
  ring: "10" | "20";
};

/** A token line, or a nested bullet list under the previous line */
export type TokenLine = ListItem | { sub: ListItem[] };

export type TokenCard<T> = {
  heading: string;
  /** Card background: default bg-white/[0.03], soft = bg-white/5 */
  tone?: "soft";
  items: T[];
};

export type DesignTokens = {
  label: string;
  heading: string;
  /** Card heading size: text-xs | text-sm */
  cardHeading: "xs" | "sm";
  colors: TokenCard<Swatch>;
  typography: TokenCard<TokenLine>;
  features: TokenCard<TokenLine>;
};

export type BeatBlock =
  | { type: "p"; text: Rich }
  | { type: "list"; items: ListItem[] }
  /** Full-width image: classic = h-[340px] sm:h-[350px], showcase = h-[320px] sm:h-[380px] */
  | { type: "image"; image: ImageRef; size: "classic" | "showcase" }
  /** Two fixed-height (260px) images side by side from md */
  | { type: "pair"; images: [ImageRef, ImageRef] }
  /** Two-column grid of screens at natural height */
  | { type: "grid"; images: SizedImage[] }
  /** One screen at natural height, max-w-xs */
  | { type: "narrow"; image: SizedImage };

export type Beat = {
  /** e.g. "01 / Problem & Narrative" */
  label: string;
  heading: Rich;
  blocks: BeatBlock[];
};

export type Quote = {
  /** Small mono labels separated by "•", e.g. ["Feedback", "Verified Project"] */
  meta: [string, string];
  text: string;
  author: string;
  role: string;
};

export type CaseStudy = {
  slug: string;
  /** Legacy source file, for reference while the content is being cleaned up */
  legacyFile: string;
  seo: {
    /** Legacy <title>, used verbatim (absolute, no layout suffix) */
    title: string;
    description: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
  };
  look: CaseStudyLook;
  backLabel: string;
  hero: {
    eyebrow?: { text: string; tone: EyebrowTone };
    title: Rich;
    intro: Rich;
    /** Cinzel display serif (text-4xl sm:text-6xl) */
    serif?: boolean;
  };
  meta: { label: string; value: string }[];
  mockup: Mockup;
  tokens?: DesignTokens;
  beats: Beat[];
  quote?: Quote;
  next: { href: string; title: string; image: ImageRef };
};
