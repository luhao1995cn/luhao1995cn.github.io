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
      verificationNote: t("该会议摘要由美国电化学学会（ECS）出版。", "Tagungsabstract, veröffentlicht von The Electrochemical Society.")
    };
  });

  const patentTitles: Record<string, string> = {
    "patent-ruvo2-smart-glass": t(
      "RuₓV₁₋ₓO₂ 合金半导体薄膜材料的制备方法及其在智能玻璃领域的应用",
      "Verfahren zur Herstellung von Halbleiterdünnschichten aus einer RuₓV₁₋ₓO₂-Legierung und deren Anwendung in intelligentem Glas"
    ),
    "patent-variable-temperature-holder": t(
      "原位变温紫外–可见–红外光谱测试样品架",
      "Probenhalter für die temperaturabhängige In-situ-UV/Vis/IR-Spektroskopie"
    ),
    "patent-vo2-alloy": t(
      "一种 VO₂ 合金半导体薄膜及其制备方法与应用",
      "Halbleiterschicht aus einer VO₂-Legierung, ihre Herstellung und Anwendung"
    ),
    "patent-dual-mode-infrared": t(
      "一种双模非制冷红外探测器热层结构及其制备方法",
      "Aufbau und Herstellung einer thermischen Schicht für einen ungekühlten Infrarotdetektor mit zwei Betriebsarten"
    ),
    "patent-v2o5-sandwich": t(
      "一种五氧化二钒热敏薄膜的三明治结构及其制备方法",
      "Sandwichstruktur einer thermosensitiven Vanadiumpentoxidschicht und Verfahren zu ihrer Herstellung"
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
