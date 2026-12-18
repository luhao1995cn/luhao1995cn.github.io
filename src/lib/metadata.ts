import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { language, locales, localPath, type Locale } from "@/i18n/locale";
import { withBasePath } from "@/lib/paths";

export type PageMetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
};

export function absoluteUrl(locale: Locale, path: string) {
  return new URL(withBasePath(localPath(locale, path)), siteConfig.url).href;
}

export function alternateUrls(path: string) {
  return {
    ...Object.fromEntries(locales.map(locale => [language[locale].tag, absoluteUrl(locale, path)])),
    "x-default": absoluteUrl("en", path)
  };
}

export function createPageMetadata({
  locale, title, description, path, image = "/og-image.png", imageAlt
}: PageMetadataInput): Metadata {
  const canonical = absoluteUrl(locale, path);
  const socialTitle = path === "/" ? title : `${title} - ${siteConfig.name}`;
  const socialImage = withBasePath(image);

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical, languages: alternateUrls(path) },
    openGraph: {
      type: "website",
      locale: language[locale].og,
      alternateLocale: locales.filter(l => l !== locale).map(l => language[l].og),
      url: canonical,
      siteName: siteConfig.fullName,
      title: socialTitle,
      description,
      images: [{ url: socialImage, alt: imageAlt ?? socialTitle }]
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage]
    }
  };
}
