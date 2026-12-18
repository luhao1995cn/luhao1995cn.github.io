import type { Locale } from "@/i18n/locale";

export type TranslationLocale = Exclude<Locale, "en">;
export type Pair = readonly [zh: string, de: string];

export function choose(locale: TranslationLocale) {
  return (zh: string, de: string) => locale === "zh" ? zh : de;
}

// Missing entries must surface during static export, never as an English fallback.
export function required<T>(table: Record<string, T>, key: string): T {
  if (!Object.hasOwn(table, key)) throw new Error(`Missing translation for "${key}"`);
  return table[key];
}

export function periodLabel(period: string, locale: TranslationLocale) {
  if (locale === "de") return period.replace(/(\d{4})\.(\d{2})/g, "$2/$1").replace("Present", "heute");
  return period.replace(/(\d{4})(?:\.(\d{2}))?/g, (_, year, month) =>
    month ? `${year}年${Number(month)}月` : `${year}年`
  ).replace("–Present", "至今");
}

export function university(locale: TranslationLocale) {
  return choose(locale)("吉森大学", "Justus-Liebig-Universität Gießen");
}
