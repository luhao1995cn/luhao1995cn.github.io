import * as publications from "@/data/publications";
import type { Locale } from "@/i18n/locale";
import { choose, required, university } from "./shared";

export function getPublications(locale: Locale): typeof publications {
  if (locale === "en") return publications;
  const t = choose(locale);

  // Keep article titles, journal names, author lists and publication identifiers
  // verbatim. Only the descriptive labels around the records are translated.
  const journalArticles = publications.journalArticles.map(article => {
    if (article.id !== "ecs-2025-sinx-anodes") return article;
    return {
      ...article,
      details: article.details?.replace("Meeting abstract", t("会议摘要", "Tagungsabstract")),
      verificationNote: t("该会议摘要由美国电化学学会（ECS）出版。", "Die Electrochemical Society (ECS) veröffentlichte den Beitrag als Tagungsabstract.")
    };
  });

  const patentTitles: Record<string, string> = {
    "patent-ruvo2-smart-glass": t(
      "相变温度可调的 RuₓV₁₋ₓO₂ 合金半导体薄膜材料、制备方法及其在智能窗中的应用",
      "Halbleiterdünnschichten aus einer RuₓV₁₋ₓO₂-Legierung mit einstellbarer Phasenübergangstemperatur, ihre Herstellung und Anwendung in intelligenten Fenstern"
    ),
    "patent-variable-temperature-holder": t(
      "原位变温紫外可见红外光谱测试样品架",
      "Probenhalter für die In-situ-UV/Vis/IR-Spektroskopie bei variabler Temperatur"
    ),
    "patent-vo2-alloy": t(
      "一种 VO₂ 合金半导体薄膜及制备方法和应用",
      "Halbleiterdünnschicht aus einer VO₂-Legierung, ihre Herstellung und Anwendung"
    ),
    "patent-dual-mode-infrared": t(
      "双模式非制冷红外探测器热敏层结构及其制备方法",
      "Aufbau und Herstellung einer temperaturempfindlichen Schicht für ungekühlte Infrarotdetektoren mit zwei Betriebsarten"
    ),
    "patent-v2o5-sandwich": t(
      "三明治结构的五氧化二钒热敏薄膜及其制备方法",
      "Temperaturempfindliche Vanadiumpentoxid-Dünnschicht mit Sandwichstruktur und Verfahren zu ihrer Herstellung"
    )
  };

  return {
    ...publications,
    journalArticles,
    meetingAbstracts: journalArticles.filter(item => item.kind === "meeting-abstract"),
    doctoralTheses: publications.doctoralTheses.map(item => ({
      ...item,
      institution: university(locale),
      details: t("博士学位论文 · 物理学", "Dissertation · Physik")
    })),
    patents: publications.patents.map(item => ({
      ...item,
      title: required(patentTitles, item.id),
      identifier: item.identifier
        .replace("China patent application", t("中国专利申请", "Chinesische Patentanmeldung"))
        .replace("China patent", t("中国专利", "Chinesisches Patent"))
    }))
  };
}
