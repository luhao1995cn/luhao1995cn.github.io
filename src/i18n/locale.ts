export const locales = ["en", "zh", "de"] as const;
export type Locale = (typeof locales)[number];
export type LocalizedProps = { locale: Locale };
export type PageProps = { params: Promise<{ locale?: string }> };

export const language = {
  en: { tag: "en", og: "en_US", label: "EN", name: "English" },
  zh: { tag: "zh-CN", og: "zh_CN", label: "中文", name: "简体中文" },
  de: { tag: "de", og: "de_DE", label: "DE", name: "Deutsch" }
} as const;

export function getLocale(value?: string): Locale {
  if (value === "zh" || value === "de") return value;
  return "en";
}

export function localPath(locale: Locale, path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const bare = path.replace(/^\/(zh|de)(?=\/|$)/, "") || "/";
  return locale === "en" ? bare : `/${locale}${bare}`;
}
