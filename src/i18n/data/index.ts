import type { Locale } from "@/i18n/locale";
import { getExperience } from "./experience";
import { getInsights } from "./insights";
import { getPublications } from "./publications";
import { getResearch } from "./research";
import { getCases } from "./research-cases";
import { getSite } from "./site";

// All routes use the same records and identifiers. URLs here are deliberately
// language-neutral so rendering can apply the locale and base path just once.
function localize(locale: Locale) {
  const insights = getInsights(locale);
  const researchCases = getCases(locale, insights);
  return {
    ...getSite(locale),
    ...getExperience(locale),
    ...getPublications(locale),
    ...getResearch(locale),
    insights,
    featuredInsights: insights.slice(0, 3),
    researchCases,
    getResearchCase: (slug: string) => researchCases.find(item => item.slug === slug)
  };
}

const data = { en: localize("en"), zh: localize("zh"), de: localize("de") } satisfies Record<Locale, ReturnType<typeof localize>>;

export function getData(locale: Locale) {
  return data[locale];
}
