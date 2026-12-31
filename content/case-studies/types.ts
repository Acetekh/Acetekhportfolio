// Types for the case study pages at /projects/[slug].
// Rich text can wrap words in **double stars** to make them bold.
export type Rich = string;

export type ListItem = {
  // bold text before the rest of the line
  lead?: string;
  text: Rich;
};

export type ImageRef = {
  // /image/name.png or a full Cloudinary URL
  src: string;
  alt: string;
};

// shown at its natural size, so we need the dimensions
export type SizedImage = ImageRef & { width: number; height: number };

// Small layout differences between the two styles of case study:
// classic (with a testimonial) and showcase (with design tokens).
export type CaseStudyLook = {
  mainOffset: "none" | "md" | "lg";
  heroSpacing: "6" | "8";
  metaCard: "flat" | "shadow" | "shadow-tight";
  mockupPad: "4" | "6";
  beatsSpacing: "loose" | "compact";
  beatLabel: "neutral" | "brand";
  lightboxClose: "neutral" | "brand";
};

export type EyebrowTone = "neutral" | "mulberry" | "blue" | "pink" | "orange";

export type Mockup =
  // fixed frame that shows the top of a tall image
  | { kind: "cropped"; image: ImageRef; crop: "600" | "680" | "690" }
  | { kind: "banner"; image: ImageRef; height: "lg" | "md"; objectTop: boolean }
  // row of phone screens
  | { kind: "gallery"; columns: 4 | 5; images: SizedImage[] };

export type Swatch = {
  name: string;
  hex: string;
  usage: string;
  // fill opacity, defaults to 1
  alpha?: number;
  ring: "10" | "20";
};

// a line, or a sub list under the line before it
export type TokenLine = ListItem | { sub: ListItem[] };

export type TokenCard<T> = {
  heading: string;
  tone?: "soft";
  items: T[];
};

export type DesignTokens = {
  label: string;
  heading: string;
  cardHeading: "xs" | "sm";
  colors: TokenCard<Swatch>;
  typography: TokenCard<TokenLine>;
  features: TokenCard<TokenLine>;
};

export type BeatBlock =
  | { type: "p"; text: Rich }
  | { type: "list"; items: ListItem[] }
  | { type: "image"; image: ImageRef; size: "classic" | "showcase" }
  // two images side by side
  | { type: "pair"; images: [ImageRef, ImageRef] }
  | { type: "grid"; images: SizedImage[] }
  | { type: "narrow"; image: SizedImage };

export type Beat = {
  label: string;
  heading: Rich;
  blocks: BeatBlock[];
};

export type Quote = {
  meta: [string, string];
  text: string;
  author: string;
  role: string;
};

export type CaseStudy = {
  slug: string;
  // old html file this page came from
  legacyFile: string;
  seo: {
    // used as is, without the site name added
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
    // use the serif display font
    serif?: boolean;
  };
  meta: { label: string; value: string }[];
  mockup: Mockup;
  tokens?: DesignTokens;
  beats: Beat[];
  quote?: Quote;
};

export type NextProjectLink = { href: string; title: string; image: ImageRef };
