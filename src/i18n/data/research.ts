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
      title: t("VO₂ 薄膜相变的应变调控", "Phasenübergänge durch Verspannung steuern"),
      description: t(
        "研究金红石型 TiO₂ 衬底上 VO₂ 薄膜的外延关系、应变状态与金属–绝缘体相变之间的联系。",
        "Wie hängen die Epitaxiebeziehung zum Rutil-TiO₂-Substrat und der Verspannungszustand der VO₂-Dünnschichten mit dem Metall-Isolator-Übergang zusammen?"
      ),
      imageAlt: t("VO₂ 薄膜应变调控示意图", "Schematische Darstellung der Verspannung in VO₂-Dünnschichten")
    },
    "smart-windows": {
      title: t("智能窗涂层的界面设计", "Grenzflächen in Beschichtungen für intelligente Fenster"),
      description: t(
        "设计并评估不同的缓冲层，考察智能窗涂层能否在满足规模化制备要求的同时保持 VO₂ 的相变特性。",
        "Mit welchen Pufferschichten gelingt es, Beschichtungen für intelligente Fenster im großen Maßstab herzustellen und dabei das Phasenübergangsverhalten von VO₂ zu erhalten?"
      ),
      imageAlt: t("VO₂ 智能窗多层膜结构示意图", "Schematischer Schichtaufbau eines intelligenten Fensters auf VO₂-Basis")
    },
    "infrared-sensing": {
      title: t("用于红外传感的相变材料", "Materialien mit Phasenübergang für die Infrarotsensorik"),
      description: t(
        "研究 VO₂ 和 Ti–V–O 薄膜的物理性质与热敏电阻响应的关系，为非制冷红外探测器及其 MEMS 结构的设计提供依据。",
        "Wie beeinflussen die Eigenschaften von VO₂- und Ti–V–O-Dünnschichten das Ansprechverhalten von Thermistoren? Was folgt daraus für die Auslegung ungekühlter Infrarotdetektoren und ihrer MEMS-Strukturen?"
      ),
      imageAlt: t("Lu Hao 介绍非制冷红外探测器与 Ti–V–O 热敏电阻薄膜研究", "Lu Hao berichtet über ungekühlte Infrarotdetektoren und Ti–V–O-Thermistorschichten")
    },
    "laser-writing": {
      title: t("可编程激光微加工", "Programmierbare Lasermikrobearbeitung"),
      description: t(
        "通过 NanoScript 设定扫描轨迹和工艺参数，研究如何控制激光与材料的相互作用以及微结构的形成过程。",
        "Wie beeinflussen die in NanoScript festgelegten Scanbahnen und Prozessparameter die Wechselwirkung der Laserstrahlung mit dem Material und damit die Ausbildung von Mikrostrukturen?"
      ),
      imageAlt: t("显微镜下的激光直写微结构", "Mikroskopaufnahme einer lasergeschriebenen Mikrostruktur")
    },
    "battery-anodes": {
      title: t("固态电池用薄膜负极", "Dünnschichtanoden für Festkörperbatterien"),
      description: t(
        "借助模型薄膜和氮化硅负极，考察成分、界面及充放电条件对电化学稳定性的影响。",
        "Wie wirken sich Zusammensetzung, Grenzflächen und Zyklisierungsbedingungen auf die elektrochemische Stabilität von Modellschichten und Anoden auf Siliziumnitridbasis aus?"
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
        title: t("非制冷红外探测器用热敏电阻薄膜", "Thermistorschichten für ungekühlte Infrarotdetektoren"),
        description: t(
          "研究相变陡峭度、热滞回及热敏材料的集成方式对探测器性能的影响。",
          "Wie wirken sich die Steilheit des Phasenübergangs, die thermische Hysterese und die Integration der Thermistorschicht auf die Detektoreigenschaften aus?"
        )
      },
      {
        label: t("工艺 → 结构", "Prozess → Struktur"),
        title: t("激光直写功能微结构", "Lasergeschriebene funktionelle Mikrostrukturen"),
        description: t(
          "研究如何设定扫描轨迹和曝光条件，使材料在微米尺度上产生可重复的响应。",
          "Bei welchen Scanbahnen und Belichtungsbedingungen reagiert das Material im Mikrometerbereich reproduzierbar auf die Laserstrahlung?"
        )
      },
      {
        label: t("界面 → 循环性能", "Grenzfläche → Zyklenverhalten"),
        title: t("固态电池用薄膜负极与氮化硅负极", "Dünnschicht- und Siliziumnitridanoden für Festkörperbatterien"),
        description: t(
          "利用成分和膜厚可控的模型薄膜与 SiNₓ 基负极，研究界面相的形成、容量保持率和循环稳定性。",
          "Welche Grenzphasen bilden sich in Modellschichten und SiNₓ-basierten Anoden? Wie hängen sie mit dem Kapazitätserhalt und der Zyklenstabilität zusammen?"
        )
      }
    ],
    broaderInterests: [
      t("VO₂、ZnO、Ga₂O₃ 及相关功能氧化物中的相变", "Phasenübergänge in VO₂, ZnO, Ga₂O₃ und verwandten funktionellen Oxiden"),
      t("二维材料与异质结构", "Zweidimensionale Materialien und Heterostrukturen"),
      t("电子关联与金属–绝缘体相变", "Elektronische Korrelationen und Metall-Isolator-Übergänge"),
      t("带隙工程与光学、电子性质调控", "Bandlückenengineering und gezielte Einstellung optischer und elektronischer Eigenschaften"),
      t("锂离子电池与全固态电池用薄膜负极及氮化硅负极", "Dünnschicht- und Siliziumnitridanoden für Lithium-Ionen- und Festkörperbatterien"),
      t("脑机接口设计", "Konzepte für Gehirn-Computer-Schnittstellen")
    ],
    researchApproach: [
      {
        step: "01",
        title: t("生长", "Schichtwachstum"),
        body: t(
          "通过设计薄膜沉积工艺，调控薄膜的成分、界面、应变和层状结构。",
          "Über die Wahl des Abscheideverfahrens und der Prozessparameter steuere ich Zusammensetzung, Grenzflächen, Verspannung und Schichtaufbau."
        )
      },
      {
        step: "02",
        title: t("表征与分析", "Analyse"),
        body: t(
          "分析材料的结构和化学性质与其光学、电学及电化学响应之间的关系。",
          "Ich untersuche, wie Struktur und chemische Eigenschaften eines Materials mit seinem optischen, elektrischen und elektrochemischen Verhalten zusammenhängen."
        )
      },
      {
        step: "03",
        title: t("集成", "Integration"),
        body: t(
          "依据材料的结构与性能关系，设计涂层、热敏电阻、电池负极和微结构，并提出器件设计方案。",
          "Diese Erkenntnisse nutze ich, um Beschichtungen, Thermistoren, Batterieanoden und Mikrostrukturen zu entwickeln und neue Bauelemente zu konzipieren."
        )
      }
    ]
  };
}
