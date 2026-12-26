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
    // Legacy <title>s already carry their own suffix (or none), so skip the layout template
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

// The slug is URL data: read it inside Suspense so the nav/footer shell stays shared
// across links (partial prefetching). All slugs are still prerendered at build time.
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
