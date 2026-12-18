import { getLocale } from "@/i18n/locale";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/research/case-study-page";
import { getData } from "@/i18n/data";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import { researchCases } from "@/data/research-cases";
import { createPageMetadata } from "@/lib/metadata";

type ResearchCasePageProps = {
  params: Promise<{ slug: string; locale?: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return researchCases.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: ResearchCasePageProps): Promise<Metadata> {
  const { slug, locale: code } = await params;
  const locale = getLocale(code);
  const study = getData(locale).getResearchCase(slug);

  if (!study) return {};

  return createPageMetadata({
    title: study.title,
    description: study.summary,
    path: `/research/${study.slug}/`,
    locale,
    imageAlt: study.imageAlt,
    image: study.image
  });
}

export default async function ResearchCasePage({ params }: ResearchCasePageProps) {
  const { slug, locale: code } = await params;
  const locale = getLocale(code);
  const study = getData(locale).getResearchCase(slug);

  if (!study) notFound();

  return (
    <>
      <PageJsonLd locale={locale} path={`/research/${slug}/`} title={study.title} description={study.summary} />
      <CaseStudyPage locale={locale} study={study} />
    </>
  );
}
