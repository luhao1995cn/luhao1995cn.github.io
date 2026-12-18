import { getLocale } from "@/i18n/locale";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticle } from "@/components/content/insight-article";
import {
  createInsightMetadata,
  getInsightBySlug,
  getInsightMeta,
  getInsightStaticParams
} from "@/lib/insights";

type InsightPageProps = {
  params: Promise<{ slug: string; locale?: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getInsightStaticParams();
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug, locale: code } = await params;
  const locale = getLocale(code);
  const meta = getInsightMeta(slug, locale);

  return meta ? createInsightMetadata(meta, locale) : {};
}

export default async function InsightPage({ params }: InsightPageProps) {
  const { slug, locale: code } = await params;
  const locale = getLocale(code);
  const insight = await getInsightBySlug(slug, locale);

  if (!insight) notFound();

  return <InsightArticle locale={locale} insight={insight} />;
}
