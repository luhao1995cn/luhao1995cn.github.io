import { getData } from "@/i18n/data";
import type { LocalizedProps } from "@/i18n/locale";
import { absoluteUrl } from "@/lib/metadata";

export function PersonJsonLd({ locale }: LocalizedProps) {
  const { researchKeywords, siteConfig, socialLinks, experience } = getData(locale);
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    url: absoluteUrl(locale, "/"),
    image: new URL("/assets/site/profile-lu-hao.webp", siteConfig.url).toString(),
    jobTitle: experience[0].title,
    description: siteConfig.description,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: { en: "Justus Liebig University Giessen", zh: "吉森大学", de: "Justus-Liebig-Universität Gießen" }[locale],
      url: "https://www.uni-giessen.de/"
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: { en: "Justus Liebig University Giessen", zh: "吉森大学", de: "Justus-Liebig-Universität Gießen" }[locale]
      },
      {
        "@type": "CollegeOrUniversity",
        name: locale === "zh" ? "湖北大学" : "Hubei University"
      },
      {
        "@type": "CollegeOrUniversity",
        name: locale === "zh" ? "湖北工程学院" : "Hubei Engineering University"
      }
    ],
    knowsAbout: researchKeywords,
    sameAs: socialLinks.map((link) => link.href)
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
