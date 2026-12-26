import type { ReactNode } from "react";
import SiteNav from "@/components/site-nav/SiteNav";
import Footer from "@/components/Footer";
import { LightboxProvider } from "@/components/case-study/Lightbox";
import {
  BackLink,
  Beats,
  Hero,
  MainMockup,
  MetaGrid,
  NextProject,
  QuoteBlock,
  Tokens,
} from "@/components/case-study/sections";
import type { CaseStudy, CaseStudyLook } from "@/content/case-studies/types";

const mainOffset: Record<CaseStudyLook["mainOffset"], string> = {
  none: "",
  md: "mt-10",
  lg: "mt-16",
};

const MAIN = "w-full max-w-7xl mx-auto px-4 py-12 grow space-y-16";

/** URL-independent frame shared by every case study (legacy <body> + nav + footer) */
export function CaseStudyShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-x-hidden pb-32">
      <SiteNav />
      {children}
      <Footer />
    </div>
  );
}

/** Placeholder while the slug-specific content streams in after a client navigation */
export function CaseStudyFallback() {
  return <main className={`${MAIN} mt-10`} aria-busy="true" />;
}

/** One case study: hero, metadata, mockup, optional design tokens, three beats, optional quote, next project */
export default function CaseStudyContent({ study }: { study: CaseStudy }) {
  const { look } = study;
  return (
    <LightboxProvider closeTone={look.lightboxClose}>
      <main className={`${MAIN} ${mainOffset[look.mainOffset]}`}>
        <BackLink label={study.backLabel} />
        <Hero hero={study.hero} spacing={look.heroSpacing} />
        <MetaGrid items={study.meta} card={look.metaCard} />
        <MainMockup mockup={study.mockup} pad={look.mockupPad} />
        {study.tokens && <Tokens tokens={study.tokens} />}
        <Beats beats={study.beats} look={look} />
        {study.quote && <QuoteBlock quote={study.quote} />}
        <NextProject next={study.next} />
      </main>
    </LightboxProvider>
  );
}
