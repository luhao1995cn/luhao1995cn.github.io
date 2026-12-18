import { NotFound } from "@/components/site/not-found";
import { getLocale, type PageProps } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export async function generateMetadata({ params }: PageProps) {
  const t = messages[getLocale((await params).locale)].error;
  return { title: t.label, description: t.intro, robots: { index: false } };
}

export default async function ErrorPage({ params }: PageProps) {
  return <NotFound locale={getLocale((await params).locale)} />;
}
