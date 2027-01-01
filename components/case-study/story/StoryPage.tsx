import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Playfair_Display, Poppins, Space_Grotesk } from "next/font/google";
import { Icon } from "@iconify/react";
import Brackets from "@/components/Brackets";
import Reveal from "@/components/Reveal";
import { bracketButton, bracketButtonInk, bracketLabel, bracketLabelInk } from "@/components/bracket-button";
import { LightboxTrigger } from "@/components/case-study/Lightbox";
import { NextProject } from "@/components/case-study/sections";
import type { NextProjectLink, ProjectFont, Quote, Story, StoryNote, StorySection } from "@/content/case-studies/types";
import { Laptop, Phone, PhoneShot } from "./devices";
import { inkOn } from "./ink";
import ScrollScreens from "./ScrollScreens";
import "./story.css";

// the fonts the projects use
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-project", preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-project", preload: false });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-project",
  preload: false,
});

// inter is already the site font
const fonts: Record<ProjectFont, string> = {
  "space-grotesk": grotesk.variable,
  playfair: playfair.variable,
  poppins: poppins.variable,
  inter: "",
};

type Section<K extends StorySection["kind"]> = Extract<StorySection, { kind: K }>;
type Shared = { no: string; story: Story };

export default function StoryPage({ story, quote, next }: { story: Story; quote?: Quote; next: NextProjectLink }) {
  const total = String(story.sections.length).padStart(2, "0");
  return (
    <main
      className={`st ${story.font ? fonts[story.font] : ""}`}
      style={
        {
          "--panel": story.panel,
          "--panel-ink": story.panelInk ? "#141211" : "#ffffff",
          "--dark": story.dark,
        } as CSSProperties
      }
    >
      <Hero story={story} />
      <Facts story={story} />
      {story.result && <Result result={story.result} />}
      {story.sections.map((s, i) => {
        const shared = { no: `${String(i + 1).padStart(2, "0")}/${total}`, story };
        switch (s.kind) {
          case "brief":
            return <Brief key={i} s={s} {...shared} />;
          case "style":
            return <Style key={i} s={s} {...shared} />;
          case "closeup":
            return <Closeup key={i} s={s} {...shared} />;
          case "order":
            return <Order key={i} s={s} {...shared} />;
          case "range":
            return <Range key={i} s={s} {...shared} />;
          case "parts":
            return <Parts key={i} s={s} {...shared} />;
          case "flow":
            return <Flow key={i} s={s} {...shared} />;
          case "steps":
            return <Steps key={i} s={s} {...shared} />;
          case "screens":
            return <Screens key={i} s={s} {...shared} />;
        }
      })}
      {quote && <Review quote={quote} liveUrl={story.liveUrl} />}
      <div className="st-next">
        <NextProject next={next} />
      </div>
    </main>
  );
}

const screenOf = (story: Story) => story.screen ?? story.dark;

function Hero({ story }: { story: Story }) {
  const { art, panelInk: ink } = story;
  return (
    <section className="st-hero" data-art={"laptop" in art ? "laptop" : "phones"}>
      <div className="st-panel">
        {story.pitch && (
          <svg className="st-pitch" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <path d="M600 0v640M0 130h170v380H0M1200 130h-170v380h170M170 250a95 95 0 0 1 0 140M1030 250a95 95 0 0 0 0 140" />
            <circle cx="600" cy="320" r="130" />
          </svg>
        )}
        <Link href="/projects" className={`${ink ? bracketButtonInk : bracketButton} px-4 py-2.5`}>
          <Brackets color={ink ? "border-neutral-900" : undefined} />
          <span className={ink ? bracketLabelInk : bracketLabel}>
            <Icon
              icon="lucide:arrow-left"
              className="text-sm transition-transform duration-300 group-hover:-translate-x-1"
            />
            All projects
          </span>
        </Link>
        <h1 style={{ "--len": story.name.length } as CSSProperties}>{story.name}</h1>
        <div className="st-hero-text">
          <p>{story.line}</p>
          {story.liveUrl && <LiveLink href={story.liveUrl} ink={ink} />}
        </div>
      </div>
      <div className="st-hero-art">
        {story.floats?.map((f, i) => (
          <Image
            key={f.src}
            src={f.src}
            alt={f.alt}
            width={f.width}
            height={f.height}
            sizes="(min-width: 768px) 300px, 40vw"
            loading="eager"
            className={`st-float st-float-${i + 1}`}
          />
        ))}
        {"laptop" in art ? (
          <Laptop className="st-hero-laptop" eager>
            <LightboxTrigger src={art.laptop.src} label={art.laptop.alt} className="h-full w-full">
              <Image
                src={art.laptop.src}
                alt={art.laptop.alt}
                fill
                sizes="(min-width: 768px) 640px, 84vw"
                loading="eager"
                className="object-cover object-top"
              />
            </LightboxTrigger>
          </Laptop>
        ) : (
          art.phones.map((p, i) => (
            <PhoneShot
              key={p.src}
              image={p}
              screen={screenOf(story)}
              ownBar={story.ownBar}
              sizes="(min-width: 768px) 280px, 46vw"
              className={`st-hero-phone-${i + 1}`}
              eager
            />
          ))
        )}
      </div>
    </section>
  );
}

function LiveLink({ href, ink = false }: { href: string; ink?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${ink ? bracketButtonInk : bracketButton} px-6 py-3.5`}
    >
      <Brackets color={ink ? "border-neutral-900" : undefined} />
      <span className={ink ? bracketLabelInk : bracketLabel}>
        Visit live site
        <Icon
          icon="lucide:arrow-up-right"
          className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </a>
  );
}

function Facts({ story }: { story: Story }) {
  return (
    <section className="st-wrap st-facts" aria-label="Project facts">
      <dl>
        {story.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="st-tools">
        <p>Made with</p>
        <ul>
          {story.tools.map((t) => (
            <li key={t.name}>
              <Icon icon={t.icon} aria-hidden />
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Result({ result }: { result: StoryNote }) {
  return (
    <section className="st-wrap st-result">
      <Reveal className="st-head">
        <p className="st-no">The result</p>
        <div>
          <h2>{result.title}</h2>
          <p>{result.text}</p>
        </div>
      </Reveal>
    </section>
  );
}

function Head({ no, s }: { no: string; s: { label: string; heading: string; text?: string } }) {
  return (
    <Reveal className="st-head">
      <p className="st-no">
        <b>{no}</b> {s.label}
      </p>
      <div>
        <h2>{s.heading}</h2>
        {s.text && <p>{s.text}</p>}
      </div>
    </Reveal>
  );
}

function Brief({ s, no }: Shared & { s: Section<"brief"> }) {
  return (
    <section className="st-wrap st-sec">
      <Head no={no} s={s} />
      <div className="st-brief">
        {s.cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 90}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Style({ s, no }: Shared & { s: Section<"style"> }) {
  return (
    <section className="st-wrap st-sec">
      <Head no={no} s={s} />
      {s.font && (
        <div className="st-type">
          <Reveal className="st-type-big">
            <span aria-hidden>Aa</span>
            <p>{s.font.sample}</p>
          </Reveal>
          <Reveal className="st-type-side" delay={90}>
            <h3>{s.font.name}</h3>
            <p className="st-abc" aria-hidden>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
            </p>
            <ul>
              {s.font.weights.map(([name, weight]) => (
                <li key={weight} style={{ fontWeight: weight }}>
                  {name} <span>{weight}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      )}
      <Reveal as="ul" className={`st-colors${s.font ? "" : " st-colors-only"}`}>
        {s.colors.map((c) => (
          <li key={c.name} style={{ background: c.hex, color: inkOn(c.hex) }}>
            <b>{c.name}</b>
            <span>{c.hex}</span>
          </li>
        ))}
      </Reveal>
    </section>
  );
}

function Closeup({ s, no, story }: Shared & { s: Section<"closeup"> }) {
  return (
    <section className="st-wrap st-sec">
      <Head no={no} s={s} />
      <div className="st-close">
        <div className="st-close-art">
          {s.cards.map((c, i) => (
            <LightboxTrigger key={c.src} src={c.src} label={c.alt} className={`st-card st-card-${i + 1}`}>
              <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes="(min-width: 1024px) 240px, 34vw" />
            </LightboxTrigger>
          ))}
          <PhoneShot
            image={s.phone}
            screen={screenOf(story)}
            ownBar={story.ownBar}
            sizes="(min-width: 1024px) 320px, 50vw"
            className="st-close-phone"
          />
          <Image
            src={s.pop.src}
            alt={s.pop.alt}
            width={s.pop.width}
            height={s.pop.height}
            sizes="(min-width: 1024px) 400px, 64vw"
            className={`st-pop${s.popCard ? ` st-pop-card st-pop-${s.popCard}` : ""}`}
          />
        </div>
        <ul className={`st-notes${s.popCard ? ` st-notes-${s.popCard}` : ""}`}>
          {s.notes.map((n) => (
            <li key={n.title}>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Order({ s, no, story }: Shared & { s: Section<"order"> }) {
  return (
    <section className="st-night">
      <div className="st-wrap">
        <Head no={no} s={s} />
        <div className="st-order">
          <div className="st-order-bag">
            <PhoneShot image={s.phone} screen={screenOf(story)} sizes="(min-width: 768px) 300px, 64vw" />
            {s.summary && (
              <LightboxTrigger src={s.summary.src} label={s.summary.alt} className="st-summary">
                <Image
                  src={s.summary.src}
                  alt={s.summary.alt}
                  width={s.summary.width}
                  height={s.summary.height}
                  sizes="(min-width: 768px) 300px, 60vw"
                />
              </LightboxTrigger>
            )}
          </div>
          <div className="st-order-line" aria-hidden>
            <Icon icon="simple-icons:whatsapp" />
          </div>
          <Phone screen="#111b21" className="st-chat-phone">
            <div className="st-chat">
              <div className="st-chat-top">
                <Icon icon="lucide:chevron-left" aria-hidden />
                <i aria-hidden>{s.chat.name[0]}</i>
                <b>{s.chat.name}</b>
              </div>
              <div className="st-chat-msg">
                {s.chat.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
                <small>9:41</small>
              </div>
            </div>
          </Phone>
        </div>
        <ol className="st-steps">
          {s.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Range({ s, no }: Shared & { s: Section<"range"> }) {
  return (
    <section className="st-sec">
      <div className="st-wrap">
        <Head no={no} s={s} />
      </div>
      <div className="st-rail">
        <ul>
          {s.items.map((item) => (
            <li key={item.src}>
              <svg viewBox="0 0 100 60" aria-hidden>
                <path d="M50 30V20a8 8 0 1 0-8-8M50 30 8 54h84z" />
              </svg>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 240px, 44vw"
              />
            </li>
          ))}
        </ul>
      </div>
      <dl className="st-wrap st-groups">
        {s.groups.map((g) => (
          <div key={g.title}>
            <dt>{g.title}</dt>
            <dd>{g.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Parts({ s, no }: Shared & { s: Section<"parts"> }) {
  return (
    <section className="st-wrap st-sec">
      <Head no={no} s={s} />
      <div className="st-parts">
        {s.items.map((p) => (
          <Reveal as="figure" key={p.title} className={p.wide ? "st-part-wide" : undefined}>
            <LightboxTrigger src={p.image.src} label={p.image.alt} className="st-part-pic">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                sizes={p.wide ? "(min-width: 1280px) 1160px, 92vw" : "(min-width: 768px) 560px, 92vw"}
              />
            </LightboxTrigger>
            <figcaption>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Flow({ s, no, story }: Shared & { s: Section<"flow"> }) {
  return (
    <section className="st-night">
      <div className="st-wrap">
        <Head no={no} s={s} />
      </div>
      <div className="st-flow">
        <ol>
          {s.screens.map((p) => (
            <li key={p.title}>
              <PhoneShot
                image={p.image}
                screen={screenOf(story)}
                ownBar={story.ownBar}
                sizes="(min-width: 1024px) 270px, 62vw"
              />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Steps({ s, no }: Shared & { s: Section<"steps"> }) {
  return (
    <section className="st-night">
      <div className="st-wrap">
        <Head no={no} s={s} />
        <ol className="st-time">
          {s.items.map((t, i) => (
            <Reveal as="li" key={t.when} delay={i * 90}>
              <b>{t.when}</b>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Screens({ s, no, story }: Shared & { s: Section<"screens"> }) {
  return (
    <section className="st-wrap st-sec">
      <Head no={no} s={s} />
      <ScrollScreens address={s.address} desktop={s.desktop} phone={s.phone} screen={screenOf(story)} />
    </section>
  );
}

function Review({ quote, liveUrl }: { quote: Quote; liveUrl?: string }) {
  return (
    <section className="st-wrap st-sec">
      <Reveal className="st-review">
        <p className="st-no">{quote.label ?? "What the client said"}</p>
        <blockquote>{quote.text}</blockquote>
        <div>
          <p>
            <b>{quote.author}</b>
            {quote.role}
          </p>
          {liveUrl && <LiveLink href={liveUrl} ink />}
        </div>
      </Reveal>
    </section>
  );
}
