import { researchCases } from "@/data/research-cases";
import type { Locale } from "@/i18n/locale";
import type { InsightMeta, ResearchCaseStudy } from "@/types/content";
import { choose, periodLabel, required, university } from "./shared";
import { terminology } from "./terms";

type CaseText = Pick<ResearchCaseStudy,
  "eyebrow" | "title" | "summary" | "organization" | "status" | "imageAlt" |
  "question" | "contributions" | "significance"> & {
  workflow: Array<{ title: string; body: string }>;
  gallery?: Array<{ alt: string; caption: string }>;
};

export function getCases(locale: Locale, insights: InsightMeta[]): ResearchCaseStudy[] {
  if (locale === "en") return researchCases;
  const t = choose(locale);
  const term = terminology(locale);
  const jlu = university(locale);

  const cases: Record<string, CaseText> = {
    "strain-engineered-vo2": {
      eyebrow: t("薄膜生长 → 结构 → 材料响应", "Schichtwachstum → Struktur → Materialverhalten"),
      title: t("外延 VO₂ 薄膜的应变调控", "Kontrolle der Verspannung in epitaktischen VO₂-Dünnschichten"),
      summary: t(
        "研究金红石型 TiO₂ 衬底上 VO₂ 薄膜的金属–绝缘体相变，分析其与外延生长边界条件及薄膜应变状态的关系。",
        "An VO₂-Dünnschichten auf Rutil-TiO₂-Substraten untersuchte ich, wie die Randbedingungen des epitaktischen Wachstums und der Verspannungszustand der Schichten mit dem Metall-Isolator-Übergang zusammenhängen."
      ),
      organization: `${jlu} · ${t("博士课题与合作研究", "Promotion und Forschungskooperation")}`,
      status: t(
        "博士课题已完成，研究成果见同行评议期刊论文和博士学位论文。",
        "Die Arbeiten sind abgeschlossen. Die Ergebnisse sind in begutachteten Fachartikeln und in meiner Dissertation dokumentiert."
      ),
      imageAlt: t("TiO₂ 衬底上 VO₂ 薄膜处于应变状态和部分弛豫状态时的结构示意图", "Verspannte und teilweise relaxierte VO₂-Schichten auf einem TiO₂-Substrat"),
      question: t(
        "在金红石型 TiO₂ 上外延生长的 VO₂ 薄膜中，应变状态与金属–绝缘体相变有何关系？",
        "Wie hängt der Verlauf des Metall-Isolator-Übergangs mit dem Verspannungszustand epitaktischer VO₂-Schichten auf Rutil-TiO₂ zusammen?"
      ),
      workflow: [
        {
          title: t("调控薄膜结构", "Schichtstruktur einstellen"),
          body: t(
            "在 TiO₂ 衬底上外延生长 VO₂ 薄膜，利用薄膜与衬底间的外延关系控制结构边界条件。",
            "Ich stellte epitaktische VO₂-Schichten auf TiO₂ her und nutzte die Epitaxiebeziehung zwischen Schicht und Substrat, um die strukturellen Randbedingungen festzulegen."
          )
        },
        {
          title: t("分析应变与相变的关系", "Verspannung und Phasenübergang untersuchen"),
          body: t(
            "比较不同应变状态下 VO₂ 薄膜的相变行为，并结合 Ti–V–O 薄膜的光谱表征结果分析薄膜结构。",
            "Ich verglich den Verlauf des Metall-Isolator-Übergangs bei unterschiedlicher Verspannung. Die Strukturanalyse ergänzte ich durch spektroskopische Befunde aus verwandten Arbeiten an Ti–V–O-Dünnschichten."
          )
        },
        {
          title: t("归纳薄膜设计原则", "Kriterien für die Schichtauslegung ableiten"),
          body: t(
            "根据薄膜结构与相变行为的关系，归纳功能薄膜设计中需要考虑的外延条件、界面特性和应变弛豫等因素。",
            "Aus dem Zusammenhang zwischen Struktur und Phasenübergang leitete ich ab, wie sich Epitaxie, Grenzflächen und die Relaxation der Verspannung bei der Auslegung funktioneller Schichten berücksichtigen lassen."
          )
        }
      ],
      contributions: [
        t(
          "主导应变状态与金属–绝缘体相变关系的研究，以第一作者身份在 Applied Physics Letters 发表研究成果。",
          "Ich leitete die Studie zum Zusammenhang zwischen Verspannungszustand und Metall-Isolator-Übergang. Die Ergebnisse veröffentlichte ich als Erstautor in Applied Physics Letters."
        ),
        t(
          "在博士课题中研究薄膜应变、界面特性与缓冲层设计。",
          "Im Rahmen meiner Promotion befasste ich mich mit der Verspannung und den Grenzflächen in Dünnschichtsystemen sowie mit dem Design von Pufferschichten."
        ),
        t(
          "结合结构分析，探讨 VO₂ 及相关 Ti–V–O 薄膜的光学、电学和光谱特性。",
          "Ich untersuchte, wie die Struktur von VO₂ und verwandten Ti–V–O-Systemen mit ihren optischen, elektrischen und spektroskopischen Eigenschaften zusammenhängt."
        )
      ],
      significance: t(
        "VO₂ 薄膜的金属–绝缘体相变与生长过程中形成的薄膜结构密切相关。结合薄膜与衬底的外延关系及应变弛豫情况，可以更好地解释不同薄膜的相变行为。",
        "Die Ergebnisse zeigen, wie sich der Verlauf des Metall-Isolator-Übergangs in VO₂ anhand der beim Wachstum entstandenen Schichtstruktur deuten lässt. Dabei spielen die Epitaxiebeziehung zum Substrat und die Relaxation der Verspannung eine wichtige Rolle."
      )
    },
    "smart-window-buffer-layers": {
      eyebrow: t("界面设计 → 光学响应 → 涂层规模化制备", "Grenzflächendesign → optische Eigenschaften → Prozessskalierung"),
      title: t("VO₂ 智能窗涂层的缓冲层设计", "Pufferschichtdesign für intelligente Fenster mit VO₂-Beschichtung"),
      summary: t(
        "评估采用 CuₓTi₁₋ₓO₂ 缓冲层能否兼顾 VO₂ 的热致变色性能与智能窗涂层规模化制备的工艺要求。",
        "Ich untersuchte, ob sich mit CuₓTi₁₋ₓO₂-Pufferschichten die thermochromen Eigenschaften von VO₂ auch bei einer Fertigung intelligenter Fenster in größerem Maßstab erhalten lassen."
      ),
      organization: `${jlu} · ${t("与 Fraunhofer IST 合作", "Kooperation mit dem Fraunhofer IST")}`,
      status: t("相关论文经同行评议后于 2026 年发表，博士学位论文也已公开。", "Der begutachtete Fachartikel erschien 2026. Auch die Dissertation ist öffentlich zugänglich."),
      imageAlt: t("含铜钛氧化物缓冲层的 VO₂ 智能窗多层膜结构示意图", "VO₂-Schichtsystem mit einer Pufferschicht aus Kupfer-Titan-Oxid für intelligente Fenster"),
      question: t(
        "能否通过优化缓冲层设计，使涂层更易于生产，同时保持 VO₂ 智能窗所需的热致变色性能？",
        "Kann eine geeignete Pufferschicht die Herstellung der Beschichtung unter praxisnahen Bedingungen erleichtern und dabei die thermochromen Eigenschaften von VO₂ erhalten?"
      ),
      workflow: [
        {
          title: t("设计界面", "Grenzfläche gestalten"),
          body: t(
            "在衬底与 VO₂ 功能层之间引入缓冲层，构建纳米尺度的多层膜结构。",
            "In den von mir hergestellten nanoskaligen Mehrschichtsystemen bildet eine Pufferschicht den Übergang zwischen dem Substrat und der funktionellen VO₂-Schicht."
          )
        },
        {
          title: t("权衡涂层性能与工艺要求", "Schichteigenschaften und Prozessanforderungen abwägen"),
          body: t(
            "比较不同缓冲层对 VO₂ 相变行为和光学性质的影响，综合考察涂层性能、沉积温度与工艺成本。",
            "Ich untersuchte, wie sich die Wahl der Pufferschicht auf den Phasenübergang und die optischen Eigenschaften von VO₂ auswirkt. Dabei bezog ich auch die Abscheidetemperatur und die Prozesskosten ein."
          )
        },
        {
          title: t("评估涂层的适用性", "Eignung für thermochrome Fenster prüfen"),
          body: t(
            "根据热致变色智能窗对光学性能、相变特性和制备工艺的要求，综合评估多层膜结构的适用性。",
            "Für die Beurteilung des gesamten Schichtaufbaus wog ich die optischen und thermochromen Eigenschaften gegen die Anforderungen an die Fertigung ab."
          )
        }
      ],
      contributions: [
        t(
          "主导 CuₓTi₁₋ₓO₂ 缓冲层研究，以第一作者身份在 Solar Energy Materials and Solar Cells 发表研究成果。",
          "Ich leitete die Studie zu CuₓTi₁₋ₓO₂-Pufferschichten. Die Ergebnisse veröffentlichte ich als Erstautor in Solar Energy Materials and Solar Cells."
        ),
        t(
          "在博士课题中建立了薄膜结构与性能之间的关系，为功能层和缓冲层的选材提供依据。",
          "Im Rahmen meiner Promotion erarbeitete ich Struktur-Eigenschafts-Beziehungen als Grundlage für die Auswahl der Funktions- und Pufferschichten."
        ),
        t(
          "评估在保持热致变色性能的前提下降低沉积温度和生产成本的可行途径。",
          "Ich prüfte Möglichkeiten, die Abscheidetemperatur und die Herstellungskosten zu senken und dabei die thermochromen Eigenschaften zu erhalten."
        )
      ],
      significance: t(
        "面向智能窗应用，涂层的光学性质和相变特性需要结合实际制备条件来评价。这项研究将沉积温度和生产成本纳入缓冲层选材与多层膜设计。",
        "Die Arbeit zeigt, wie sich die Eignung einer Beschichtung für intelligente Fenster beurteilen lässt. Dafür sind neben den optischen Eigenschaften und dem Phasenübergang von VO₂ auch die Abscheidetemperatur und die Fertigungskosten entscheidend."
      )
    },
    "programmable-laser-microstructures": {
      eyebrow: t("几何设计与编程 → 加工 → 微结构", "Programmierte Geometrie → Fertigung → Mikrostruktur"),
      title: t("微结构的可编程激光直写", "Mikrostrukturen durch programmierbares direktes Laserschreiben"),
      summary: t(
        "利用 NanoScript 设定扫描轨迹和工艺参数，研究如何根据设计图形调控激光与材料的相互作用，实现微结构的可重复制备。",
        "Mit NanoScript lege ich die Scanbahnen und Prozessparameter fest. Ich untersuche, wie sich die Wechselwirkung zwischen Laserstrahlung und Material so steuern lässt, dass Mikrostrukturen mit der vorgegebenen Geometrie reproduzierbar entstehen."
      ),
      organization: `${jlu} · ${t("博士后研究", "Forschung als Postdoktorand")}`,
      status: t(
        "项目正在进行中，现已公开一篇研究笔记和微结构的原始显微图像。",
        "Das Projekt ist in Arbeit. Bisher habe ich eine Forschungsnotiz und eigene Mikroskopaufnahmen der Strukturen veröffentlicht."
      ),
      imageAlt: t("激光直写微结构的显微图像", "Mikroskopaufnahme einer lasergeschriebenen Mikrostruktur"),
      question: t(
        "激光直写过程中，预设的几何形状、扫描轨迹和曝光条件如何影响微结构的形成？",
        "Wie beeinflussen die programmierte Geometrie, die Scanbahn und die Belichtungsbedingungen die Ausbildung der Mikrostruktur beim direkten Laserschreiben?"
      ),
      workflow: [
        {
          title: t("设定扫描轨迹", "Scanbahn programmieren"),
          body: t(
            "用 NanoScript 设定几何形状、激光功率、扫描速度、填充线间距、曝光剂量和直写顺序。",
            "In NanoScript lege ich die Geometrie, die Laserleistung, die Scangeschwindigkeit, den Abstand der Fülllinien, die Belichtungsdosis und die Schreibreihenfolge fest."
          )
        },
        {
          title: t("制备微结构", "Struktur fertigen"),
          body: t(
            "采用激光直写和三维微纳打印制备微结构，并根据器件设计需要结合光刻胶显影、光刻、薄膜沉积和剥离等工艺。",
            "Ich fertige die Strukturen durch direktes Laserschreiben und 3D-Mikro- und Nanodruck. Je nach Bauelement ergänze ich den Prozess um weitere Schritte wie das Entwickeln des Fotolacks, Fotolithografie, Dünnschichtabscheidung und Lift-off."
          )
        },
        {
          title: t("对比设计与实际形貌", "Entwurf und gefertigte Struktur vergleichen"),
          body: t(
            "分析实际形貌与预设扫描轨迹、曝光条件之间的关系，据此改进工艺，提高加工重复性。",
            "Ich analysiere, wie Scanbahnen und Belichtungsbedingungen die Morphologie der Mikrostrukturen beeinflussen. Anhand der Ergebnisse optimiere ich die Wiederholbarkeit des Prozesses."
          )
        }
      ],
      contributions: [
        t(
          "在博士后阶段开展光学微结构的可编程加工与光响应器件制备研究。",
          "Als Postdoktorand entwickle ich programmierbare Verfahren zur Herstellung optischer Mikrostrukturen und arbeite an der Fertigung lichtempfindlicher Bauelemente."
        ),
        t(
          "研究脚本中设定的几何形状和工艺参数如何影响激光与材料的相互作用。",
          "Ich untersuche, wie sich die im Skript festgelegte Geometrie und die Prozessparameter auf die Wechselwirkung zwischen Laserstrahlung und Material auswirken."
        ),
        t(
          "用自行拍摄的光学显微图像和扫描电镜图像记录加工过程。",
          "Den Fertigungsprozess dokumentiere ich mit eigenen licht- und rasterelektronenmikroskopischen Aufnahmen."
        )
      ],
      significance: t(
        "这项研究从薄膜制备与表征拓展到微结构的直接加工。现阶段的重点是建立可控的加工方法，按设计图形制备微结构，并通过显微观察检验实际形貌。",
        "Das Projekt ergänzt meine Arbeiten zur Herstellung und Charakterisierung dünner Schichten um die direkte Fertigung von Mikrostrukturen. Im Mittelpunkt steht derzeit die Entwicklung eines Verfahrens, mit dem sich vorgegebene Geometrien im Mikrometerbereich kontrolliert herstellen und mikroskopisch überprüfen lassen."
      ),
      gallery: [
        {
          alt: t("激光直写放射状微结构的扫描电镜图像", "Rasterelektronenmikroskopische Aufnahme einer durch direktes Laserschreiben erzeugten Radialstruktur"),
          caption: t("激光直写放射状微结构的扫描电镜图像，标尺为 1 mm。", "Rasterelektronenmikroskopische Aufnahme der lasergeschriebenen Radialstruktur. Der Maßstabsbalken entspricht 1 mm.")
        },
        {
          alt: t("封装后的激光直写微结构与一枚 20 欧分硬币并排放置", "Gekapselte lasergeschriebene Mikrostruktur neben einer 20-Cent-Münze"),
          caption: t("封装后的微结构与一枚 20 欧分硬币的大小对比。", "Gekapselte Mikrostruktur mit einer 20-Cent-Münze zum Größenvergleich.")
        }
      ]
    }
  };

  const evidenceLabels: Record<string, string> = {
    "Primary publication": t("主要论文", "Zentrale Publikation"),
    "Related spectroscopy": t("相关光谱研究", "Ergänzende spektroskopische Studie"),
    "Doctoral thesis": t("博士学位论文", "Dissertation"),
    "Research exchange": t("学术交流", "Wissenschaftlicher Austausch"),
    "Research note": t("研究笔记", "Forschungsnotiz"),
    "Current project": t("在研项目", "Laufendes Projekt")
  };
  const details: Record<string, string> = {
    "Doctoral thesis": `${jlu} · 2025`,
    "Research exchange": t("研究笔记与研讨会记录 · 2026", "Forschungsnotiz und Workshopbericht · 2026"),
    "Research note": t("研究方法与工作流程 · 2026", "Methoden und Vorgehensweise · 2026"),
    "Current project": t(`博士后研究 · ${jlu} · 2026 年至今`, `Forschung als Postdoktorand · ${jlu} · seit 2026`)
  };
  const linkTitles = Object.fromEntries(insights.map(item => [`/insights/${item.slug}/`, item.title]));

  return researchCases.map(study => {
    const fields = required(cases, study.slug);
    if (study.workflow.length !== fields.workflow.length || study.contributions.length !== fields.contributions.length ||
        study.gallery?.length !== fields.gallery?.length) {
      throw new Error(`Incomplete ${locale} research case: ${study.slug}`);
    }
    return {
      ...study,
      ...fields,
      period: periodLabel(study.period, locale),
      tags: study.tags.map(term),
      workflow: study.workflow.map(({ step }, i) => ({ step, ...fields.workflow[i] })),
      gallery: study.gallery?.map(({ image }, i) => ({ image, ...fields.gallery![i] })),
      evidence: study.evidence.map(item => ({
        ...item,
        label: required(evidenceLabels, item.label),
        title: item.href?.startsWith("/") ? required(linkTitles, item.href)
          : item.label === "Current project" ? t("激光直写光学微结构", "Lasergeschriebene optische Mikrostrukturen") : item.title,
        detail: details[item.label] ?? item.detail
      }))
    };
  });
}
