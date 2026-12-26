import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cinzel } from "next/font/google";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import { LightboxTrigger } from "@/components/case-study/Lightbox";
import { LeadText, Rich } from "@/components/case-study/Rich";
import type {
  Beat,
  BeatBlock,
  CaseStudy,
  CaseStudyLook,
  DesignTokens,
  EyebrowTone,
  ImageRef,
  Mockup,
  Quote,
  SizedImage,
  Swatch,
  TokenCard,
  TokenLine,
} from "@/content/case-studies/types";

// Display serif used by the Nkiru hero titles (legacy `.font-serif-luxury`)
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600", "700"] });

/* Literal class maps: Tailwind only sees complete class names */

/*
 * Line heights: in the legacy Tailwind v3 CDN build a responsive font size (sm:text-xl)
 * also reset line-height and won over a base `leading-*`. v4 keeps the `leading-*`, so the
 * matching `sm:leading-*` is spelled out to keep the original rhythm.
 * Spacing: v4 `space-y-*` puts margin under each child (v3: above), so blocks inside a
 * `space-y-6` column drop their legacy `mt-6` (v3 overrode it anyway).
 */

const eyebrowTone: Record<EyebrowTone, string> = {
  neutral: "bg-neutral-800/80 border-white/10 text-neutral-300",
  mulberry: "bg-[#8E5A82]/20 border-[#8E5A82]/40 text-[#D4A3C8]",
  blue: "bg-[#0066FF]/20 border-[#0066FF]/40 text-[#66A3FF]",
  pink: "bg-[#D81B60]/20 border-[#D81B60]/40 text-[#FF4081]",
  orange: "bg-orange-500/10 border-orange-500/20 text-orange-400",
};

const metaCard: Record<CaseStudyLook["metaCard"], string> = {
  flat: "transition-all space-y-1",
  shadow: "transition-all duration-200 shadow-xl space-y-2",
  "shadow-tight": "transition-all duration-200 shadow-xl space-y-1",
};

const cropHeight: Record<Extract<Mockup, { kind: "cropped" }>["crop"], string> = {
  "600": "h-[600px] sm:h-[600px]",
  "680": "h-[600px] sm:h-[680px]",
  "690": "h-[600px] sm:h-[690px]",
};

const IMAGE_HOVER = "group-hover:scale-105 transition-transform duration-700 ease-out";
const SCREEN_HOVER = "group-hover:scale-105 transition-transform duration-500";

/* ---------------- Back link ---------------- */

export function BackLink({ label }: { label: string }) {
  return (
    <Link
      href="/projects"
      className="relative group inline-flex items-center justify-center px-4 py-2.5 bg-white/3 hover:bg-white/8 backdrop-blur-md border border-white/10 transition-all duration-300"
    >
      <Brackets />
      <span className="text-xs font-mono tracking-[0.15em] uppercase text-white font-semibold flex items-center gap-2 whitespace-nowrap">
        <Icon
          icon="lucide:arrow-left"
          className="text-sm text-brand-tint transition-transform duration-300 group-hover:-translate-x-1"
        />
        {label}
      </span>
    </Link>
  );
}

/* ---------------- Hero ---------------- */

export function Hero({ hero, spacing }: { hero: CaseStudy["hero"]; spacing: CaseStudyLook["heroSpacing"] }) {
  return (
    <section className={`text-center ${spacing === "6" ? "space-y-6" : "space-y-8"} max-w-4xl mx-auto`}>
      {hero.eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${eyebrowTone[hero.eyebrow.tone]} text-xs font-mono uppercase tracking-widest`}
        >
          {hero.eyebrow.text}
        </div>
      )}
      <h1
        className={
          hero.serif
            ? `text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight sm:leading-none ${cinzel.className}`
            : "text-3xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight sm:leading-none"
        }
      >
        <Rich text={hero.title} />
      </h1>
      <p className="text-neutral-400 text-base sm:text-xl font-normal leading-relaxed sm:leading-7 max-w-3xl mx-auto">
        <Rich text={hero.intro} />
      </p>
    </section>
  );
}

/* ---------------- Metadata grid ---------------- */

export function MetaGrid({ items, card }: { items: CaseStudy["meta"]; card: CaseStudyLook["metaCard"] }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((m) => (
        <div
          key={m.label}
          className={`p-6 bg-white/3 backdrop-blur-md text-center border border-white/10 hover:border-neutral-500 rounded-2xl ${metaCard[card]}`}
        >
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block">{m.label}</span>
          <h3 className="text-lg font-semibold text-white">{m.value}</h3>
        </div>
      ))}
    </section>
  );
}

/* ---------------- Screens at natural height (phone mockups) ---------------- */

function Screen({ image, sizes, eager = false }: { image: SizedImage; sizes: string; eager?: boolean }) {
  return (
    <LightboxTrigger
      src={image.src}
      label={image.alt}
      className="rounded-2xl overflow-hidden border border-white/10 bg-neutral-900"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        className={`w-full h-auto object-cover ${SCREEN_HOVER}`}
      />
    </LightboxTrigger>
  );
}

/* ---------------- Main mockup ---------------- */

const MOCKUP_SIZES = "(min-width: 1280px) 1248px, 100vw";

export function MainMockup({ mockup, pad }: { mockup: Mockup; pad: CaseStudyLook["mockupPad"] }) {
  const sectionClass = pad === "4" ? "pt-4" : "pt-6";

  if (mockup.kind === "gallery") {
    return (
      <section className={sectionClass}>
        <div
          className={
            mockup.columns === 5
              ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
              : "grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          }
        >
          {mockup.images.map((img, i) => (
            <Screen
              key={img.src + i}
              image={img}
              eager={i === 0}
              sizes={
                mockup.columns === 5
                  ? "(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
                  : "(min-width: 1024px) 300px, 50vw"
              }
            />
          ))}
        </div>
      </section>
    );
  }

  if (mockup.kind === "cropped") {
    // Fixed frame that shows the top part of a taller cover-fitted image
    return (
      <section className={sectionClass}>
        <LightboxTrigger
          src={mockup.image.src}
          label={mockup.image.alt}
          className="w-full h-[300px] sm:h-[400px] rounded-3xl overflow-hidden"
        >
          <div className={`relative w-full ${cropHeight[mockup.crop]}`}>
            <Image
              src={mockup.image.src}
              alt={mockup.image.alt}
              fill
              sizes={MOCKUP_SIZES}
              loading="eager"
              fetchPriority="high"
              className={`object-cover rounded-3xl ${IMAGE_HOVER}`}
            />
          </div>
        </LightboxTrigger>
      </section>
    );
  }

  return (
    <section className={sectionClass}>
      <LightboxTrigger
        src={mockup.image.src}
        label={mockup.image.alt}
        className={`w-full ${
          mockup.height === "lg" ? "h-[340px] sm:h-[500px]" : "h-[320px] sm:h-[480px]"
        } rounded-3xl overflow-hidden border border-white/10`}
      >
        <Image
          src={mockup.image.src}
          alt={mockup.image.alt}
          fill
          sizes={MOCKUP_SIZES}
          loading="eager"
          fetchPriority="high"
          className={`object-cover ${mockup.objectTop ? "object-top" : ""} rounded-3xl ${IMAGE_HOVER}`}
        />
      </LightboxTrigger>
    </section>
  );
}

/* ---------------- Section label ("01 / Problem") ---------------- */

function SectionLabel({ text, tone = "neutral" }: { text: string; tone?: CaseStudyLook["beatLabel"] }) {
  return (
    <div className="flex items-center gap-3 text-neutral-400">
      <span className="w-8 h-px bg-neutral-600" />
      <span
        className={`text-xs font-mono uppercase tracking-widest ${
          tone === "brand" ? "text-brand-tint" : "text-neutral-300"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

/* ---------------- Design tokens ---------------- */

function swatchColor(s: Swatch) {
  if (s.alpha === undefined) return s.hex;
  const n = parseInt(s.hex.slice(1), 16);
  return `rgb(${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255} / ${s.alpha})`;
}

function TokenCardShell<T>({
  card,
  headingSize,
  bodyClassName,
  children,
}: {
  card: TokenCard<T>;
  headingSize: DesignTokens["cardHeading"];
  bodyClassName: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`p-6 ${card.tone === "soft" ? "bg-white/5" : "bg-white/3"} border border-white/5 rounded-2xl space-y-4`}
    >
      <h3
        className={`${headingSize === "sm" ? "text-sm" : "text-xs"} font-mono text-neutral-400 uppercase tracking-wider`}
      >
        {card.heading}
      </h3>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

function TokenLines({ lines }: { lines: TokenLine[] }) {
  return lines.map((line, i) =>
    "sub" in line ? (
      <ul key={i} className="space-y-1 text-xs text-neutral-400 list-disc pl-4">
        {line.sub.map((item, j) => (
          <li key={j}>
            <LeadText item={item} leadClassName="" />
          </li>
        ))}
      </ul>
    ) : (
      <p key={i}>
        <LeadText item={line} />
      </p>
    ),
  );
}

export function Tokens({ tokens }: { tokens: DesignTokens }) {
  return (
    <section className="p-8 bg-white/2 backdrop-blur-md border border-white/10 rounded-3xl space-y-8">
      <SectionLabel text={tokens.label} />
      <h2 className="text-2xl sm:text-3xl font-bold text-white">{tokens.heading}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TokenCardShell card={tokens.colors} headingSize={tokens.cardHeading} bodyClassName="space-y-3">
          {tokens.colors.items.map((s) => (
            <div key={s.hex + s.name} className="flex items-center gap-3">
              <span
                className={`w-8 h-8 rounded-lg border ${s.ring === "20" ? "border-white/20" : "border-white/10"}`}
                style={{ backgroundColor: swatchColor(s) }}
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  {s.name} ({s.hex})
                </p>
                <p className="text-xs text-neutral-400">{s.usage}</p>
              </div>
            </div>
          ))}
        </TokenCardShell>

        <TokenCardShell
          card={tokens.typography}
          headingSize={tokens.cardHeading}
          bodyClassName="space-y-2 text-neutral-300 text-sm"
        >
          <TokenLines lines={tokens.typography.items} />
        </TokenCardShell>

        <TokenCardShell
          card={tokens.features}
          headingSize={tokens.cardHeading}
          bodyClassName="space-y-2 text-xs text-neutral-400"
        >
          <TokenLines lines={tokens.features.items} />
        </TokenCardShell>
      </div>
    </section>
  );
}

/* ---------------- Beats ---------------- */

const BEAT_SIZES = "(min-width: 1024px) 740px, 100vw";

function BeatImage({ image, frame, rounded }: { image: ImageRef; frame: string; rounded: string }) {
  return (
    <LightboxTrigger src={image.src} label={image.alt} className={`w-full ${frame} ${rounded} overflow-hidden border border-white/10`}>
      <Image src={image.src} alt={image.alt} fill sizes={BEAT_SIZES} className={`object-cover ${rounded} ${IMAGE_HOVER}`} />
    </LightboxTrigger>
  );
}

function Block({ block }: { block: BeatBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <Rich text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="space-y-4 list-disc pl-5">
          {block.items.map((item, i) => (
            <li key={i}>
              <LeadText item={item} />
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <BeatImage
          image={block.image}
          rounded="rounded-3xl"
          frame={block.size === "classic" ? "h-[340px] sm:h-[350px]" : "h-[320px] sm:h-[380px]"}
        />
      );
    case "pair":
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {block.images.map((img, i) => (
            <BeatImage key={img.src + i} image={img} rounded="rounded-2xl" frame="h-[260px]" />
          ))}
        </div>
      );
    case "grid":
      return (
        <div className="grid grid-cols-2 gap-4">
          {block.images.map((img, i) => (
            <Screen key={img.src + i} image={img} sizes="(min-width: 1024px) 360px, 50vw" />
          ))}
        </div>
      );
    case "narrow":
      return (
        <div className="max-w-xs">
          <Screen image={block.image} sizes="320px" />
        </div>
      );
  }
}

function BeatRow({ beat, labelTone }: { beat: Beat; labelTone: CaseStudyLook["beatLabel"] }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 lg:sticky lg:top-24">
        <SectionLabel text={beat.label} tone={labelTone} />
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
          <Rich text={beat.heading} />
        </h2>
      </div>
      <div className="lg:col-span-8 space-y-6 text-neutral-400 text-base sm:text-lg leading-relaxed sm:leading-7">
        {beat.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>
    </div>
  );
}

export function Beats({ beats, look }: { beats: Beat[]; look: CaseStudyLook }) {
  return (
    <section
      className={`w-full max-w-6xl mx-auto px-4 ${
        look.beatsSpacing === "loose" ? "py-16 space-y-24" : "py-8 space-y-20"
      }`}
    >
      {beats.map((beat, i) => (
        <Fragment key={beat.label}>
          {i > 0 && <hr className="border-white/10" />}
          <BeatRow beat={beat} labelTone={look.beatLabel} />
        </Fragment>
      ))}
    </section>
  );
}

/* ---------------- Testimonial ---------------- */

export function QuoteBlock({ quote }: { quote: Quote }) {
  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-12">
      <div className="border-l-2 border-white/20 pl-6 sm:pl-10 py-2 space-y-6">
        <div className="flex items-center gap-3 text-xs font-mono text-neutral-500 uppercase tracking-wider">
          <span>{quote.meta[0]}</span>
          <span>•</span>
          <span>{quote.meta[1]}</span>
        </div>
        <blockquote className="text-xl sm:text-2xl text-neutral-200 font-normal leading-relaxed sm:leading-8 max-w-2xl">
          {quote.text}
        </blockquote>
        <div className="text-sm font-mono text-neutral-400">
          <strong className="text-white font-normal">{quote.author}</strong>, {quote.role}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Next project ---------------- */

export function NextProject({ next }: { next: CaseStudy["next"] }) {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-8">
      <Link
        href={next.href}
        className="group relative block w-full overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800 p-8 sm:p-12 transition-all duration-300 hover:border-neutral-700"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={next.image.src}
            alt={next.image.alt}
            fill
            sizes="(min-width: 1024px) 992px, 100vw"
            className="object-cover object-center opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
        </div>

        <div className="relative z-10 flex flex-col justify-end min-h-[220px]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">Next Project</span>
              <h3 className="text-3xl sm:text-4xl font-semibold text-white mt-1 tracking-tight">{next.title}</h3>
            </div>
            <div className="w-12 h-12 shrink-0 rounded-full border border-white/10 bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
              <Icon
                icon="lucide:arrow-up-right"
                className="text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300"
              />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
