import { language } from "@/i18n/locale";
import { absoluteUrl, type PageMetadataInput } from "@/lib/metadata";

export function PageJsonLd({ locale, title, description, path }: PageMetadataInput) {
  const data = {
    "@context": "https://schema.org",
    "@type": path === "/about/" ? "AboutPage" : path === "/contact/" ? "ContactPage" : "WebPage",
    inLanguage: language[locale].tag,
    name: title,
    description,
    url: absoluteUrl(locale, path),
    isPartOf: { "@type": "WebSite", url: absoluteUrl(locale, "/"), name: "Lu Hao" }
  };
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
