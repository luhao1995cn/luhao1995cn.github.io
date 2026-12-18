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
      role: t("博士后研究人员 · 材料物理学者", "Postdoktorand · Materialphysiker"),
      title: t("Lu Hao | 薄膜材料与器件研究", "Lu Hao | Dünnschichten und Bauelemente"),
      description: t(
        "研究涵盖薄膜生长、结构与性能表征、微纳加工及面向器件应用的材料设计，涉及功能氧化物、传感与储能。",
        "Forschung zu Dünnschichtwachstum, Struktur-Eigenschafts-Beziehungen sowie Mikro- und Nanofabrikation mit Schwerpunkt auf funktionellen Oxiden, Sensorik und Energiespeicherung."
      ),
      shortBio: t(
        "我结合薄膜生长、结构与物性表征和微纳加工，研究材料的响应机制，并探索其在传感、储能及微型器件中的应用。",
        "Ich verbinde Dünnschichtwachstum, Struktur- und Eigenschaftsanalyse sowie Mikro- und Nanofabrikation, um Materialverhalten zu verstehen und für Sensoren, Energiespeicher und Mikrobauelemente zu nutzen."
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
