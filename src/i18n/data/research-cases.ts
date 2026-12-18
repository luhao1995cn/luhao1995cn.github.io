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
      eyebrow: t("生长 → 结构 → 材料响应", "Wachstum → Struktur → Materialantwort"),
      title: t("外延 VO₂ 薄膜的应变工程", "Dehnungsengineering in epitaktischen VO₂-Dünnschichten"),
      summary: t(
        "从结构与性能的关系出发，研究金红石型 TiO₂ 衬底上 VO₂ 薄膜的外延边界条件和应变状态与金属–绝缘体相变之间的关联。",
        "An VO₂-Dünnschichten auf Rutil-TiO₂-Substraten habe ich untersucht, wie die Randbedingungen des epitaktischen Wachstums und der Dehnungszustand mit dem Metall-Isolator-Übergang zusammenhängen."
      ),
      organization: `${jlu} · ${t("博士课题与合作研究", "Promotion und Forschungskooperation")}`,
      status: t(
        "博士阶段的研究已完成，成果见同行评议论文和博士学位论文。",
        "Abgeschlossene Promotionsforschung, dokumentiert in begutachteten Fachartikeln und der Dissertation."
      ),
      imageAlt: t("TiO₂ 衬底上处于应变状态及部分弛豫状态的 VO₂ 膜层示意图", "Verspannte und teilweise relaxierte VO₂-Schichten auf einem TiO₂-Substrat"),
      question: t(
        "在金红石型 TiO₂ 上外延生长的 VO₂ 薄膜中，应变状态与金属–绝缘体相变有何关系？",
        "Wie hängt der Dehnungszustand von epitaktischem VO₂ auf Rutil-TiO₂ mit dem Verlauf des Metall-Isolator-Übergangs zusammen?"
      ),
      workflow: [
        {
          title: t("调控薄膜结构", "Schichtstruktur einstellen"),
          body: t(
            "制备外延 VO₂/TiO₂ 薄膜结构，利用薄膜与衬底间的外延关系控制结构边界条件。",
            "Bei der Herstellung epitaktischer VO₂/TiO₂-Schichtsysteme nutzte ich die Beziehung zwischen Schicht und Substrat, um definierte strukturelle Randbedingungen zu schaffen."
          )
        },
        {
          title: t("解析结构与响应的关系", "Struktur und Materialantwort untersuchen"),
          body: t(
            "比较不同应变状态下的相变行为，并结合相关 Ti–V–O 薄膜研究中的光谱结果对结构分析进行补充。",
            "Ich verglich den Dehnungszustand mit dem Übergangsverhalten und ergänzte die Strukturanalyse durch spektroskopische Befunde aus verwandten Arbeiten an Ti–V–O-Dünnschichten."
          )
        },
        {
          title: t("提炼设计准则", "Gestaltungsregeln ableiten"),
          body: t(
            "根据观察到的结构与相变之间的关系，分析设计功能薄膜时应如何考虑外延、界面与应变弛豫。",
            "Aus dem beobachteten Zusammenhang zwischen Struktur und Phasenübergang leitete ich ab, wie Epitaxie, Grenzflächen und Relaxation beim Entwurf funktioneller Schichten zu berücksichtigen sind."
          )
        }
      ],
      contributions: [
        t(
          "主导了应变状态与金属–绝缘体相变行为关联性的研究，并以第一作者身份在 Applied Physics Letters 发表论文。",
          "Ich leitete die Untersuchung zum Zusammenhang zwischen Dehnungszustand und Metall-Isolator-Übergang und veröffentlichte sie als Erstautor in Applied Physics Letters."
        ),
        t(
          "在博士课题中研究了薄膜应变、界面及缓冲层设计。",
          "Im Rahmen meiner Promotion untersuchte ich die Dehnung, die Grenzflächen und die Auslegung von Pufferschichten in Dünnschichtsystemen."
        ),
        t(
          "结合结构分析，探讨了 VO₂ 及相关 Ti–V–O 体系中的光学、电学和光谱学问题。",
          "Für VO₂ und verwandte Ti–V–O-Systeme verknüpfte ich die Strukturanalyse mit optischen, elektrischen und spektroskopischen Fragestellungen."
        )
      ],
      significance: t(
        "这项研究揭示了薄膜生长与材料性能之间的联系。薄膜体系形成的结构状态是理解材料功能响应的关键，单独考察某个材料参数难以体现这种关系。",
        "Die Arbeit zeigt, wie das Schichtwachstum die Eigenschaften des Materials prägt. Um die funktionelle Antwort zu verstehen, muss man den strukturellen Zustand berücksichtigen, der sich im Schichtsystem ausbildet."
      )
    },
    "smart-window-buffer-layers": {
      eyebrow: t("界面设计 → 光学响应 → 涂层规模化制备", "Grenzflächendesign → optische Antwort → skalierbare Beschichtung"),
      title: t("VO₂ 智能窗涂层的缓冲层设计", "Pufferschichten für intelligente Fenster mit VO₂-Beschichtung"),
      summary: t(
        "从界面工程角度评估 CuₓTi₁₋ₓO₂ 缓冲层能否兼顾 VO₂ 的热致变色性能与智能窗的规模化制备需求。",
        "Mit CuₓTi₁₋ₓO₂-Pufferschichten habe ich untersucht, wie sich die thermochromen Eigenschaften von VO₂ mit einer skalierbaren Fertigung intelligenter Fenster vereinbaren lassen."
      ),
      organization: `${jlu} · ${t("与 Fraunhofer IST 合作", "Kooperation mit dem Fraunhofer IST")}`,
      status: t("同行评议论文于 2026 年发表，另有博士学位论文可供查阅。", "Begutachteter Fachartikel 2026 erschienen. Die Dissertation ist ebenfalls zugänglich."),
      imageAlt: t("含铜钛氧化物缓冲层的 VO₂ 智能窗膜层结构示意图", "Schichtaufbau eines intelligenten VO₂-Fensters mit einer Pufferschicht aus Kupfer-Titan-Oxid"),
      question: t(
        "能否通过设计缓冲层，在保留 VO₂ 智能窗实用性能的同时，使涂层结构更适合实际生产条件？",
        "Lässt sich die Funktion von VO₂ in intelligenten Fenstern durch geeignete Pufferschichten erhalten und der Schichtaufbau zugleich an praxisnahe Produktionsbedingungen anpassen?"
      ),
      workflow: [
        {
          title: t("设计界面", "Grenzfläche gestalten"),
          body: t(
            "构建纳米尺度多层膜结构，借助缓冲层衔接衬底结构与 VO₂ 功能薄膜。",
            "In nanoskaligen Mehrschichtsystemen bildet die Pufferschicht den Übergang zwischen dem Substrataufbau und der funktionellen VO₂-Schicht."
          )
        },
        {
          title: t("权衡性能与工艺要求", "Zielkonflikte bewerten"),
          body: t(
            "分析缓冲层的选择如何影响相变与光学性能，重点考察沉积温度、功能表现和工艺成本。",
            "Ich untersuchte den Einfluss der Pufferschicht auf den Phasenübergang und das optische Verhalten. Im Fokus standen Abscheidetemperatur, Funktion und Prozesskosten."
          )
        },
        {
          title: t("面向涂层应用评估", "Eignung als Beschichtung prüfen"),
          body: t(
            "综合热致变色智能窗的多项需求评估膜层组合，避免仅以单项实验指标判断材料优劣。",
            "Ich bewertete den gesamten Schichtaufbau anhand der Anforderungen an thermochrome Fenster. Dabei kam es auf das Zusammenspiel mehrerer Kenngrößen an."
          )
        }
      ],
      contributions: [
        t(
          "主导了 CuₓTi₁₋ₓO₂ 缓冲层研究，并以第一作者身份在 Solar Energy Materials and Solar Cells 发表论文。",
          "Ich leitete die Arbeit zu CuₓTi₁₋ₓO₂-Pufferschichten und veröffentlichte sie als Erstautor in Solar Energy Materials and Solar Cells."
        ),
        t(
          "在博士课题中建立了用于选择功能层与缓冲层的结构–性能关系。",
          "Im Rahmen meiner Promotion erarbeitete ich Struktur-Eigenschafts-Beziehungen für die Auswahl von Funktions- und Pufferschichten."
        ),
        t(
          "评估了在保持热致变色性能的同时降低沉积温度与生产成本的可行途径。",
          "Ich prüfte Möglichkeiten, die Abscheidetemperatur und die Herstellungskosten zu senken und dabei die thermochromen Eigenschaften zu erhalten."
        )
      ],
      significance: t(
        "这项研究将材料表征与工程应用相结合，评估光学和相变性能时也考虑了多层涂层实际制造中的工艺限制。",
        "Die Arbeit verbindet Materialcharakterisierung und anwendungsorientierte Entwicklung. In die Bewertung der optischen Eigenschaften und des Phasenübergangs fließen auch die fertigungstechnischen Grenzen des Schichtaufbaus ein."
      )
    },
    "programmable-laser-microstructures": {
      eyebrow: t("几何编程 → 加工 → 微结构", "Programmierte Geometrie → Fertigung → Mikrostruktur"),
      title: t("可编程激光直写微结构", "Programmierbare Mikrostrukturen durch direktes Laserschreiben"),
      summary: t(
        "这项正在开展的微加工研究利用 NanoScript 定义扫描轨迹和工艺参数，探究几何设计与激光–材料相互作用的关系，以实现微结构的可重复制备。",
        "In diesem laufenden Projekt definiere ich Scanbahnen und Prozessparameter mit NanoScript. Ich untersuche, wie die vorgegebene Geometrie und die Wechselwirkung von Laser und Material die reproduzierbare Fertigung von Mikrostrukturen bestimmen."
      ),
      organization: `${jlu} · ${t("博士后研究", "Forschung als Postdoktorand")}`,
      status: t(
        "研究仍在进行中。目前公开的资料包括一篇研究笔记和微结构原始图像。",
        "Laufende Forschung. Bisher sind ein Forschungsbericht und eigene Aufnahmen der Mikrostrukturen öffentlich zugänglich."
      ),
      imageAlt: t("激光直写微结构的显微图像", "Mikroskopaufnahme einer lasergeschriebenen Mikrostruktur"),
      question: t(
        "编程设定的几何形状、扫描轨迹和曝光条件如何影响激光直写形成的微结构？",
        "Wie bestimmen die programmierte Geometrie, die Scanbahn und die Belichtungsbedingungen die beim direkten Laserschreiben entstehende Mikrostruktur?"
      ),
      workflow: [
        {
          title: t("编写扫描轨迹", "Scanbahn programmieren"),
          body: t(
            "用 NanoScript 设定几何形状、激光功率、扫描速度、填充线间距、曝光剂量与写入顺序。",
            "Mit NanoScript lege ich Geometrie, Laserleistung, Scangeschwindigkeit, Abstand der Fülllinien, Belichtungsdosis und Schreibreihenfolge fest."
          )
        },
        {
          title: t("制备微结构", "Struktur fertigen"),
          body: t(
            "根据器件设计需要，将激光直写和三维微纳打印与光刻胶显影、光刻、薄膜沉积及剥离工艺相结合。",
            "Je nach Bauelementkonzept kombiniere ich direktes Laserschreiben und 3D-Mikro- und Nanodruck mit Fotolackentwicklung, Fotolithografie, Dünnschichtabscheidung und Lift-off."
          )
        },
        {
          title: t("对比设计与制备结果", "Entwurf und Ergebnis vergleichen"),
          body: t(
            "对照编程路径、曝光条件及最终微观形貌，据此提高加工的重复性。",
            "Ich vergleiche die entstandene Mikrostruktur mit den programmierten Bahnen und Belichtungsbedingungen, um die Wiederholbarkeit zu verbessern."
          )
        }
      ],
      contributions: [
        t(
          "目前在博士后阶段开展可编程光学微结构与光响应器件制备研究。",
          "Als Postdoktorand entwickle ich Verfahren für programmierbare optische Mikrostrukturen und die Fertigung lichtempfindlicher Bauelemente."
        ),
        t(
          "研究脚本定义的几何形状和工艺参数与实际激光–材料相互作用之间的关系。",
          "Ich untersuche, wie sich die im Skript festgelegte Geometrie und die Prozessparameter auf die Wechselwirkung von Laser und Material auswirken."
        ),
        t(
          "在研究过程中用自行拍摄的光学显微镜和扫描电子显微镜图像记录加工流程。",
          "Den Ablauf der laufenden Arbeiten dokumentiere ich mit eigenen licht- und rasterelektronenmikroskopischen Aufnahmen."
        )
      ],
      significance: t(
        "这项工作将研究范围从薄膜制备和表征拓展到直接加工微结构。目前的重点在于建立一种方法，将设计的几何形状转化为可控、可检验的微结构。",
        "Das Projekt erweitert die Arbeiten zur Schichtherstellung und Charakterisierung um die direkte Strukturierung. Der methodische Schwerpunkt liegt darauf, vorgegebene Geometrien kontrolliert in überprüfbare Mikrostrukturen umzusetzen."
      ),
      gallery: [
        {
          alt: t("激光直写放射状结构的扫描电子显微镜图像", "Rasterelektronenmikroskopische Aufnahme einer lasergeschriebenen radialen Struktur"),
          caption: t("放射状直写结构的扫描电镜图像，标尺长度为 1 mm。", "Rasterelektronenmikroskopische Aufnahme einer radialen Schreibstruktur. Der Maßstabsbalken entspricht 1 mm.")
        },
        {
          alt: t("封装后的激光直写微结构与一枚 20 欧分硬币并排放置", "Gekapselte lasergeschriebene Mikrostruktur neben einer 20-Cent-Münze"),
          caption: t("封装后的微结构，以一枚 20 欧分硬币作尺寸参照。", "Gekapselte Struktur mit einer 20-Cent-Münze als Größenvergleich.")
        }
      ]
    }
  };

  const evidenceLabels: Record<string, string> = {
    "Primary publication": t("主要论文", "Zentrale Publikation"),
    "Related spectroscopy": t("相关光谱研究", "Verwandte spektroskopische Arbeit"),
    "Doctoral thesis": t("博士学位论文", "Dissertation"),
    "Research exchange": t("学术交流", "Wissenschaftlicher Austausch"),
    "Research note": t("研究笔记", "Forschungsnotiz"),
    "Current project": t("在研项目", "Laufendes Projekt")
  };
  const details: Record<string, string> = {
    "Doctoral thesis": `${jlu} · 2025`,
    "Research exchange": t("研究笔记与研讨会记录 · 2026", "Forschungsnotiz und Workshopbericht · 2026"),
    "Research note": t("研究方法与工作流程 · 2026", "Methoden und Vorgehensweise · 2026"),
    "Current project": t(`博士后研究 · ${jlu} · 2026 年至今`, `Postdoktorat · ${jlu} · 2026–heute`)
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
