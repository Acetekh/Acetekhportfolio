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
  // over the quote, "What the client said" when left out
  label?: string;
};

// The light page. Sections are numbered in the order they're listed.
export type StorySection =
  | { kind: "brief"; label: string; heading: string; text?: string; cards: StoryNote[] }
  | {
      kind: "style";
      label: string;
      heading: string;
      text: string;
      // leave out when the project uses the system font
      font?: { name: string; sample: string; weights: [string, number][] };
      colors: { name: string; hex: string }[];
    }
  | {
      kind: "closeup";
      label: string;
      heading: string;
      text: string;
      phone: ImageRef;
      // pops out of the phone screen
      pop: SizedImage;
      // the pop is a piece of the screen, not a cut out
      popCard?: "top" | "low";
      // one card on each side, behind the phone
      cards: [SizedImage, SizedImage];
      notes: [StoryNote, StoryNote, StoryNote, StoryNote];
    }
  | {
      kind: "order";
      label: string;
      heading: string;
      text: string;
      phone: ImageRef;
      summary?: SizedImage;
      chat: { name: string; lines: string[] };
      steps: StoryNote[];
    }
  | { kind: "range"; label: string; heading: string; text: string; items: SizedImage[]; groups: StoryNote[] }
  // pieces of the interface, each with a short note
  | { kind: "parts"; label: string; heading: string; text?: string; items: StoryPart[] }
  // phone screens in order
  | { kind: "flow"; label: string; heading: string; text?: string; screens: (StoryNote & { image: ImageRef })[] }
  // dark timeline
  | { kind: "steps"; label: string; heading: string; text?: string; items: (StoryNote & { when: string })[] }
  | {
      kind: "screens";
      label: string;
      heading: string;
      text: string;
      address: string;
      // full page screenshots, they move inside the frame as you scroll
      desktop: SizedImage;
      phone: SizedImage;
    };

export type StoryNote = { title: string; text: string };

export type StoryPart = StoryNote & {
  image: SizedImage;
  // takes the whole row
  wide?: boolean;
};

export type Story = {
  // the project's own colours, panel can be a gradient
  panel: string;
  // dark text on the panel, for light colours
  panelInk?: boolean;
  dark: string;
  // behind the clock on the phone, a hex, same as dark when left out
  screen?: string;
  // for screens that already have a status bar drawn in
  ownBar?: boolean;
  font?: ProjectFont;
  pitch?: boolean;
  name: string;
  line: string;
  liveUrl?: string;
  art: { phones: [ImageRef, ImageRef] } | { laptop: ImageRef };
  floats?: SizedImage[];
  facts: { label: string; value: string }[];
  tools: { icon: string; name: string }[];
  // what came out of it, leave out when there is nothing true to say
  result?: StoryNote;
  sections: StorySection[];
};

export type ProjectFont = "space-grotesk" | "playfair" | "poppins" | "inter";

type Base = {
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
  quote?: Quote;
};

export type StoryStudy = Base & { story: Story };

// the first dark layout, only the hidden case studies still use it
export type ClassicStudy = Base & {
  story?: undefined;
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
};

export type CaseStudy = StoryStudy | ClassicStudy;

export type NextProjectLink = { href: string; title: string; image: ImageRef };
