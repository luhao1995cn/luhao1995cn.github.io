import * as site from "@/data/site";
import type { Locale } from "@/i18n/locale";
import { choose, required } from "./shared";
import { terminology } from "./terms";

export function getSite(locale: Locale) {
  if (locale === "en") return site;
  const t = choose(locale);
  const term = terminology(locale);
  const labels: Record<string, string> = {
    About: t("个人简介", "Über mich"),
    Research: t("研究方向", "Forschung"),
    Publications: t("学术成果", "Publikationen"),
    Experience: t("个人经历", "Werdegang"),
    Notes: t("学术笔记", "Notizen"),
    CV: t("个人简历", "Lebenslauf"),
    Contact: t("联系方式", "Kontakt")
  };

  return {
    siteConfig: {
      ...site.siteConfig,
      role: t("材料物理 · 博士后研究人员", "Postdoktorand · Materialphysiker"),
      title: t("Lu Hao | 薄膜材料与器件研究", "Lu Hao | Dünnschichten und Bauelemente"),
      description: t(
        "Lu Hao 博士的研究涵盖功能氧化物薄膜的生长、结构与物性表征，以及微纳加工技术在传感器和储能器件中的应用。",
        "Dr. Lu Hao untersucht Wachstum, Struktur und Eigenschaften dünner Schichten. Seine Forschungsschwerpunkte sind funktionelle Oxide, Mikro- und Nanofabrikation, Sensorik und Energiespeicherung."
      ),
      shortBio: t(
        "我研究生长条件如何影响薄膜的结构与物性，并结合微纳加工技术，探索功能薄膜在传感、储能和微型器件中的应用。",
        "Ich untersuche, wie die Wachstumsbedingungen die Struktur und die Eigenschaften dünner Schichten beeinflussen. Mit Verfahren der Mikro- und Nanofabrikation erprobe ich Anwendungen in Sensoren, Energiespeichern und Mikrobauelementen."
      ),
      location: t("德国吉森", "Gießen, Deutschland"),
      profileImageAlt: t("Lu Hao 博士的肖像", "Porträt von Dr. Lu Hao")
    },
    navigation: site.navigation.map(item => ({ ...item, label: required(labels, item.label) })),
    socialLinks: site.socialLinks.map(item => item.label === "Google Scholar"
      ? { ...item, label: t("谷歌学术", "Google Scholar") }
      : item),
    researchKeywords: site.researchKeywords.map(term),
    researchWorkflow: site.researchWorkflow.map(term),
    capabilities: site.capabilities.map(group => ({
      label: term(group.label),
      items: group.items.map(term)
    }))
  };
}
