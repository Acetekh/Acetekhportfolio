import type { ReactNode } from "react";
import SiteNav from "@/components/site-nav/SiteNav";
import Footer from "@/components/Footer";
import Ace from "@/components/ace/Ace";
import Dock from "@/components/home/Dock";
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
import StoryPage from "@/components/case-study/story/StoryPage";
import type { CaseStudy, CaseStudyLook } from "@/content/case-studies/types";
import { nextCaseStudy } from "@/content/case-studies";

const mainOffset: Record<CaseStudyLook["mainOffset"], string> = {
  none: "",
  md: "mt-10",
  lg: "mt-16",
};

const MAIN = "w-full max-w-7xl mx-auto px-4 py-12 grow space-y-16";

// the same for every case study, so it can be shared across links
export function CaseStudyShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-x-hidden">
      <SiteNav />
      {children}
      <Footer />
      <Ace
        aboveDock
        contact
        greeting="Want the short version? Tap any image to zoom in."
        ask="Liked this one? Tap me and let's talk."
      />
      <Dock page="projects" pageHref="/projects" />
    </div>
  );
}

export function CaseStudyFallback() {
  return <main className={`${MAIN} mt-10`} aria-busy="true" />;
}

export default function CaseStudyContent({ study }: { study: CaseStudy }) {
  if (study.story) {
    return (
      <LightboxProvider>
        <StoryPage story={study.story} quote={study.quote} next={nextCaseStudy(study.slug)} />
      </LightboxProvider>
    );
  }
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
        <NextProject next={nextCaseStudy(study.slug)} />
      </main>
    </LightboxProvider>
  );
}
