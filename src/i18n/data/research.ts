import * as research from "@/data/research";
import type { Locale } from "@/i18n/locale";
import type { ResearchTheme } from "@/types/content";
import { choose, required } from "./shared";
import { terminology } from "./terms";

type ThemeText = Pick<ResearchTheme, "title" | "description" | "imageAlt">;

export function getResearch(locale: Locale): typeof research {
  if (locale === "en") return research;
  const t = choose(locale);
  const term = terminology(locale);

  const themes: Record<string, ThemeText> = {
    "strain-engineering": {
      title: t("应变调控相变", "Phasenübergänge durch Dehnung steuern"),
      description: t(
        "研究金红石型 TiO₂ 衬底上 VO₂ 薄膜的外延关系和应变状态与金属–绝缘体相变之间的关联。",
        "Wie hängen Epitaxie und Dehnungszustand mit dem Metall-Isolator-Übergang in VO₂-Dünnschichten auf Rutil-TiO₂-Substraten zusammen?"
      ),
      imageAlt: t("VO₂ 薄膜结构中的应变工程示意图", "Schema des Dehnungsengineerings in VO₂-Dünnschichten")
    },
    "smart-windows": {
      title: t("智能窗涂层的界面设计", "Grenzflächen in Beschichtungen für intelligente Fenster"),
      description: t(
        "设计并评估缓冲层，在保持 VO₂ 相变性能的同时，探索适用于规模化生产的智能窗膜层结构。",
        "Entwicklung und Bewertung von Pufferschichten, die die Übergangseigenschaften von VO₂ mit skalierbaren Schichtsystemen für intelligente Fenster vereinbaren."
      ),
      imageAlt: t("VO₂ 智能窗薄膜堆叠结构示意图", "Schematischer Schichtaufbau eines intelligenten Fensters auf VO₂-Basis")
    },
    "infrared-sensing": {
      title: t("用于红外传感的相变材料", "Phasenübergangsmaterialien für die Infrarotsensorik"),
      description: t(
        "从 VO₂ 和 Ti–V–O 薄膜的物理特性出发，研究热敏电阻响应、MEMS 结构与非制冷红外探测器设计。",
        "Wie die Physik von VO₂- und Ti–V–O-Dünnschichten mit dem Verhalten von Thermistoren, MEMS-Strukturen und Konzepten für ungekühlte Infrarotdetektoren zusammenhängt."
      ),
      imageAlt: t("Lu Hao 介绍非制冷红外探测器与 Ti–V–O 热敏电阻薄膜研究", "Lu Hao berichtet über ungekühlte Infrarotdetektoren und Ti–V–O-Thermistorschichten")
    },
    "laser-writing": {
      title: t("可编程激光微加工", "Programmierbare Lasermikrobearbeitung"),
      description: t(
        "利用 NanoScript 定义扫描轨迹与工艺参数，研究如何调控激光与材料的相互作用及微结构的形成。",
        "Mit in NanoScript definierten Bahnen und Prozessparametern untersuche ich die gezielte Wechselwirkung von Laser und Material bei der Bildung von Mikrostrukturen."
      ),
      imageAlt: t("显微镜下的激光直写微结构", "Mikroskopaufnahme einer lasergeschriebenen Mikrostruktur")
    },
    "battery-anodes": {
      title: t("固态电池薄膜负极", "Dünnschichtanoden für Festkörperbatterien"),
      description: t(
        "利用可控的模型薄膜和氮化硅负极设计，研究成分、界面及循环条件对电化学稳定性的影响。",
        "An definierten Modellschichten und Anodenkonzepten auf Siliziumnitridbasis untersuche ich den Einfluss von Zusammensetzung, Grenzflächen und Zyklisierungsbedingungen auf die elektrochemische Stabilität."
      ),
      imageAlt: t("采用氮化硅负极的薄膜固态电池层状结构示意图", "Schichtaufbau einer Dünnschicht-Festkörperbatterie mit Siliziumnitridanode")
    }
  };

  return {
    researchThemes: research.researchThemes.map(theme => ({
      ...theme,
      ...required(themes, theme.id),
      image: theme.id === "battery-anodes" ? `/${locale}${theme.image}` : theme.image,
      tags: theme.tags.map(term)
    })),
    currentFocus: [
      {
        label: t("材料 → 器件", "Material → Bauelement"),
        title: t("非制冷红外探测用热敏电阻薄膜", "Thermistorschichten für die ungekühlte Infrarotdetektion"),
        description: t(
          "研究相变陡峭程度、滞回和材料集成方式对探测器整体性能的影响。",
          "Wie beeinflussen die Steilheit des Phasenübergangs, die Hysterese und die Materialintegration das Verhalten des Detektors?"
        )
      },
      {
        label: t("工艺 → 结构", "Prozess → Struktur"),
        title: t("激光直写功能微结构", "Lasergeschriebene funktionelle Mikrostrukturen"),
        description: t(
          "研究如何通过设定扫描路径和曝光条件，在微米尺度上获得可重复的材料响应。",
          "Welche programmierten Scanbahnen und Belichtungsbedingungen ermöglichen eine reproduzierbare Materialantwort auf der Mikroskala?"
        )
      },
      {
        label: t("界面 → 循环性能", "Grenzfläche → Zyklisierung"),
        title: t("固态电池用薄膜负极与氮化硅负极", "Dünnschicht- und Siliziumnitridanoden für Festkörperbatterien"),
        description: t(
          "通过可控的模型薄膜和 SiNₓ 基负极设计，研究界面相的形成、容量保持率与循环稳定性。",
          "Wie wirken sich definierte Modellschichten und SiNₓ-basierte Anodenkonzepte auf die Bildung von Grenzphasen, den Kapazitätserhalt und die Zyklenstabilität aus?"
        )
      }
    ],
    broaderInterests: [
      t("VO₂、ZnO、Ga₂O₃ 及相关功能氧化物中的相变", "Phasenübergänge in VO₂, ZnO, Ga₂O₃ und verwandten funktionellen Oxiden"),
      t("二维材料与异质结构", "Zweidimensionale Materialien und Heterostrukturen"),
      t("电子关联与金属–绝缘体相变", "Elektronische Korrelationen und Metall-Isolator-Übergänge"),
      t("能带隙工程及光学与电子性质调控", "Bandlückenengineering und gezielte Einstellung optischer und elektronischer Eigenschaften"),
      t("锂离子电池与全固态电池用薄膜负极及氮化硅负极", "Dünnschicht- und Siliziumnitridanoden für Lithium-Ionen- und Festkörperbatterien"),
      t("脑机接口设计思路", "Konzepte für Gehirn-Computer-Schnittstellen")
    ],
    researchApproach: [
      {
        step: "01",
        title: t("生长", "Schichtwachstum"),
        body: t(
          "通过薄膜沉积与工艺设计调控成分、界面、应变和膜层结构。",
          "Über Schichtabscheidung und Prozessführung stelle ich Zusammensetzung, Grenzflächen, Dehnung und Schichtaufbau gezielt ein."
        )
      },
      {
        step: "02",
        title: t("解析", "Analyse"),
        body: t(
          "探究材料的结构和化学特性与其光学、电学及电化学响应之间的关系。",
          "Ich untersuche, wie Struktur und chemische Eigenschaften die optische, elektrische und elektrochemische Antwort des Materials bestimmen."
        )
      },
      {
        step: "03",
        title: t("集成", "Integration"),
        body: t(
          "将对材料的认识用于涂层、热敏电阻、电池负极、微结构及器件方案的设计。",
          "Die Erkenntnisse fließen in die Entwicklung von Beschichtungen, Thermistoren, Batterieanoden, Mikrostrukturen und Bauelementkonzepten ein."
        )
      }
    ]
  };
}
