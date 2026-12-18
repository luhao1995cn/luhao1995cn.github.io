import { DocumentLayout, rootMetadata } from "@/app/document-layout";
import { getLocale, locales, type PageProps } from "@/i18n/locale";

export { viewport } from "@/app/document-layout";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.filter(locale => locale !== "en").map(locale => ({ locale }));
}

export async function generateMetadata({ params }: PageProps) {
  return rootMetadata(getLocale((await params).locale));
}

export default async function LocalizedLayout({ children, params }: PageProps & { children: React.ReactNode }) {
  return <DocumentLayout locale={getLocale((await params).locale)}>{children}</DocumentLayout>;
}
