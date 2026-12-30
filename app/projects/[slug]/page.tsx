import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyContent, { CaseStudyFallback, CaseStudyShell } from "@/components/case-study/CaseStudyPage";
import { caseStudySlugs, getCaseStudy } from "@/content/case-studies";

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const { seo } = study;
  const ogTitle = seo.ogTitle ?? seo.title;
  const ogDescription = seo.ogDescription ?? seo.description;
  const images = seo.ogImage ? [seo.ogImage] : undefined;
  return {
    // these titles already have the site name
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: {
      type: "website",
      url: `/projects/${study.slug}`,
      title: ogTitle,
      description: ogDescription,
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      ...(images && { images }),
    },
  };
}

// read the slug inside Suspense so the nav and footer stay shared between case studies
export default function Page({ params }: PageProps<"/projects/[slug]">) {
  return (
    <CaseStudyShell>
      <Suspense fallback={<CaseStudyFallback />}>
        <Content params={params} />
      </Suspense>
    </CaseStudyShell>
  );
}

async function Content({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudyContent study={study} />;
}
