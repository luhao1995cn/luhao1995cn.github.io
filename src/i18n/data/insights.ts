import { insights } from "@/data/insights";
import { doctoralTheses } from "@/data/publications";
import type { Locale } from "@/i18n/locale";
import type { InsightMeta } from "@/types/content";
import { choose, required } from "./shared";
import { terminology } from "./terms";

type InsightText = Pick<InsightMeta, "title" | "excerpt" | "imageAlt">;

export function getInsights(locale: Locale): InsightMeta[] {
  if (locale === "en") return insights;
  const t = choose(locale);
  const term = terminology(locale);
  const date = new Intl.DateTimeFormat(t("zh-CN", "de-DE"), { dateStyle: "long", timeZone: "UTC" });

  // Keyed by the original slug, independent of the order or filename of the posts.
  const text: Record<string, InsightText> = {
    "wtu-academic-salon-2026": {
      title: t("应邀在武汉纺织大学第 171 期学术沙龙作报告", "Eingeladener Vortrag beim 171. Wissenschaftssalon der Wuhan Textile University"),
      excerpt: t(
        "我介绍了应变和缓冲层对 VO₂ 薄膜相变及智能窗涂层光学性能的影响。来自斯洛文尼亚的 Janez Kovač 教授则介绍了薄膜表面与界面的分析方法。",
        "Mein Vortrag galt dem Einfluss von Verspannung und Pufferschichten auf VO₂-Schichten für intelligente Fenster. Professor Janez Kovač aus Slowenien stellte Methoden zur Analyse von Oberflächen und Grenzflächen vor."
      ),
      imageAlt: t("Lu Hao 在武汉纺织大学作 VO₂ 薄膜结构专题报告", "Lu Hao bei seinem Vortrag über VO₂-Dünnschichtstrukturen an der Wuhan Textile University")
    },
    "sino-german-academic-meeting-giessen": {
      title: t("吉森中德学术交流会", "Deutsch-chinesisches Wissenschaftstreffen in Gießen"),
      excerpt: t(
        "我参与筹办了这次交流会，并在会上介绍了我们利用激光直写制备太赫兹响应器件的最新进展。",
        "Ich habe das Treffen in Gießen mitorganisiert und dort unsere jüngsten Arbeiten zum direkten Laserschreiben von Bauelementen vorgestellt, die auf Terahertzstrahlung reagieren."
      ),
      imageAlt: t("2026 年吉森中德学术交流会与会人员", "Teilnehmende des deutsch-chinesischen Wissenschaftstreffens 2026 in Gießen")
    },
    "across-chinas-battery-landscape": {
      title: t("走访中国电池科研机构与企业的五点思考", "Batterieforschung in China – Eindrücke aus Wissenschaft und Industrie"),
      excerpt: t(
        "在走访国内高校、科研机构和企业的过程中，我观察到固态电池研发和产业化的几个新动向。",
        "Was treibt die Entwicklung von Festkörperbatterien in China voran? Fünf Beobachtungen aus Gesprächen an Hochschulen, in Forschungsinstituten und in Unternehmen."
      ),
      imageAlt: t("访问团成员在北京合影", "Mitglieder der Delegation in Peking")
    },
    "Sino-German-Workshop-on-VO-Based-Energy-Saving-Coatings-and-Smart-Sensing-Materials": {
      title: t("中德 VO₂ 基节能涂层与智能传感材料研讨会", "Deutsch-chinesischer Workshop zu energiesparenden Beschichtungen auf VO₂-Basis und intelligenten Sensormaterialien"),
      excerpt: t(
        "中德两国研究人员围绕 VO₂ 功能涂层、相变物理、薄膜制备技术和红外传感展开讨论。",
        "Im Mittelpunkt des Workshops standen funktionelle VO₂-Beschichtungen, die Physik der Phasenübergänge, Dünnschichttechnologien und Infrarotsensorik."
      ),
      imageAlt: t("Lu Hao 在研讨会上介绍非制冷红外探测器研究", "Lu Hao stellt auf einem Workshop Forschungsergebnisse zu ungekühlten Infrarotdetektoren vor")
    },
    "laser-direct-writing-with-nanoscript": {
      title: t("用 NanoScript 实现激光直写——从轨迹编程到材料响应", "Direktes Laserschreiben mit NanoScript – von der programmierten Schreibbahn zur Materialreaktion"),
      excerpt: t(
        "以 NanoScript 为例，分析微结构的几何设计、扫描轨迹和曝光参数如何影响激光与材料的相互作用。",
        "Am Beispiel von NanoScript zeige ich, wie die Geometrie der Struktur, die Scanbahnen und die Belichtungsparameter die Wechselwirkung zwischen Laserstrahlung und Material beeinflussen."
      ),
      imageAlt: t("激光直写放射状微结构的扫描电镜图像", "REM-Aufnahme einer durch direktes Laserschreiben erzeugten radialen Mikrostruktur")
    },
    "Practical-Lessons-from-Working-with-Vacuum-Deposition-Systems": {
      title: t("真空沉积系统的使用与故障排查", "Erfahrungen mit Vakuumbeschichtungsanlagen"),
      excerpt: t(
        "为什么工艺参数相同，沉积结果却会不同？结合脉冲激光沉积、离子束溅射和反应沉积的经验，讨论腔体使用历史与工艺漂移的关系。",
        "Warum können sich Schichten trotz gleicher Sollwerte unterscheiden? Beispiele aus der gepulsten Laserabscheidung, dem Ionenstrahlsputtern und der reaktiven Abscheidung zeigen, wie frühere Prozesse in der Kammer spätere Beschichtungen beeinflussen können."
      )
    },
    "vo2-reversible-thermal-buffer": {
      title: t("VO₂ 能否通过可逆相变抑制微尺度热点的温升？", "Eignet sich VO₂ als reversibler Wärmepuffer für mikroskopische Hotspots?"),
      excerpt: t(
        "VO₂ 发生金属–绝缘体相变时能吸收多少瞬态热量？本文讨论利用相变潜热抑制局部温度峰值的条件和局限。",
        "Beim Metall-Isolator-Übergang kann VO₂ kurzzeitig Wärme aufnehmen. Unter welchen Bedingungen lässt sich damit ein lokaler Temperaturanstieg begrenzen?"
      )
    },
    "why-enhance-tcr": {
      title: t("为什么要增大电阻温度系数（TCR）的绝对值？", "Warum der Betrag des Temperaturkoeffizienten des Widerstands (TCR) zählt"),
      excerpt: t(
        "微测辐射热计的灵敏度与响应速度往往难以兼顾。增大 TCR 的绝对值，能否在不延长热时间常数的前提下降低噪声等效温差（NETD）？",
        "Unter welchen Bedingungen senkt ein größerer TCR-Betrag die rauschäquivalente Temperaturdifferenz (NETD) eines Mikrobolometers, ohne die thermische Zeitkonstante zu verlängern?"
      ),
      imageAlt: t("电阻温度系数绝对值与红外探测器性能的关系示意图", "Einfluss des TCR-Betrags auf die Empfindlichkeit eines Infrarotdetektors")
    },
    "vo2-thermal-hysteresis-landau-view": {
      title: t("从朗道自由能看 VO₂ 热滞回及金属掺杂的影响", "Thermische Hysterese in VO₂ aus Sicht der Landau-Theorie"),
      excerpt: t(
        "从朗道自由能出发，解释 VO₂ 在升温和降温时相变温度不同的原因，并讨论金属掺杂在何种条件下可能缩小热滞回宽度。",
        "Warum unterscheiden sich die Übergangstemperaturen von VO₂ beim Heizen und Kühlen? Anhand der freien Energie nach Landau diskutiere ich, wie eine Metalldotierung die Hysterese verringern kann."
      )
    },
    "microbolometers-101": {
      title: t("微测辐射热计入门——从 TCR、NETD 到 VO₂ 热滞回对成像的影响", "Grundlagen der Mikrobolometrie – MEMS-Parameter, TCR, NETD und die Hysterese von VO₂"),
      excerpt: t(
        "从像元的热学和电学参数推导微测辐射热计的响应率，分析 VO₂ 热敏电阻的热滞回可能对红外成像产生的影响。",
        "Aus den thermischen und elektrischen Kenngrößen eines Pixels leite ich die Empfindlichkeit des Mikrobolometers ab. Wie könnte sich die thermische Hysterese eines VO₂-Thermistors im Infrarotbild bemerkbar machen?"
      )
    },
    "phd-thesis-defense": {
      title: t("博士学位论文答辩", "Verteidigung meiner Dissertation"),
      excerpt: t(
        "我通过了博士学位论文答辩。论文研究了应变调控与缓冲层设计对 VO₂ 薄膜相变和智能窗涂层性能的影响。",
        "Ich habe meine Dissertation erfolgreich verteidigt. Darin untersuche ich, wie sich Verspannung und Pufferschichten auf den Phasenübergang in VO₂ und die Eigenschaften von Beschichtungen für intelligente Fenster auswirken."
      ),
      imageAlt: t("Lu Hao 博士论文答辩现场", "Lu Hao bei der Verteidigung seiner Dissertation")
    },
    "emergent-machine-consciousness-hypothesis": {
      title: t("硬件层面的随机扰动能否促使机器意识涌现？", "Könnten stochastische Störungen in der Hardware zur Entstehung maschinellen Bewusstseins beitragen?"),
      excerpt: t(
        "硬件中的微小随机扰动能否引发复杂的机器行为？我尝试从这一问题出发，探讨机器意识可能的形成机制。",
        "Könnten kleine zufällige Störungen in der Hardware komplexes Maschinenverhalten hervorrufen? Ausgehend von dieser Frage diskutiere ich eine Hypothese zur Entstehung maschinellen Bewusstseins."
      ),
      imageAlt: t("机器意识涌现假说的抽象示意图", "Abstrakte Darstellung zur Hypothese des maschinellen Bewusstseins")
    },
    "Scripts-developed-during-my-PhD-automated-Raman-measurements-and-XRR-data-fitting": {
      title: t("博士期间的实验脚本——变温阻抗测量与 X 射线反射率拟合", "Python-Skripte aus meiner Promotionszeit für automatisierte Messungen und die Auswertung von XRR-Daten"),
      excerpt: t(
        "两个 Python 脚本分别用于自动进行变温阻抗测量，以及用 Parratt 递推法拟合 X 射线反射率（XRR）数据。",
        "Mit zwei Python-Skripten automatisiere ich temperaturabhängige Impedanzmessungen und passe mit dem Parratt-Algorithmus ein Schichtmodell an Röntgenreflektometriedaten (XRR) an."
      )
    },
    "se-modeling-vo2-thin-films": {
      title: t("VO₂ 薄膜的光谱椭偏分析与光学建模", "Optische Modellierung von VO₂-Dünnschichten mit spektroskopischer Ellipsometrie"),
      excerpt: t(
        "如何根据光谱椭偏数据拟合 VO₂ 薄膜的光学常数？本文分别介绍适用于绝缘相和金属相的光学模型。",
        "Wie lassen sich die optischen Konstanten von VO₂ aus Ellipsometriedaten bestimmen? Ich stelle die Modelle für die isolierende und die metallische Phase vor."
      )
    }
  };

  const reports: Record<string, string> = {
    "https://sme.wtu.edu.cn/info/1441/10961.htm": t(
      "武汉纺织大学微电子学院，第 171 期学术沙龙报道（2026 年 10 月 23 日）。",
      "Wuhan Textile University, Fakultät für Mikroelektronik, Bericht zum 171. Wissenschaftssalon (23. Oktober 2026)."
    ),
    "https://gjc.wtu.edu.cn/info/1021/10381.htm": t(
      "武汉纺织大学国际交流部门，关于斯洛文尼亚、德国和俄罗斯学者来访的报道（2026 年 10 月 25 日）。",
      "Wuhan Textile University, Referat für internationale Angelegenheiten, Bericht zu Gastbesuchen aus Slowenien, Deutschland und Russland (25. Oktober 2026)."
    )
  };

  for (const thesis of doctoralTheses) {
    if (!thesis.doi) continue;
    reports[thesis.doi] = t(
      `${thesis.authors}，《${thesis.title}》，博士学位论文（${thesis.year}）。`,
      `${thesis.authors}, „${thesis.title}“, Dissertation (${thesis.year}).`
    );
  }

  return insights.map(item => {
    const fields = required(text, item.slug);
    if (item.image && !fields.imageAlt) throw new Error(`Missing ${locale} alt text for ${item.slug}`);
    return {
      ...item,
      ...fields,
      category: term(item.category),
      displayDate: date.format(new Date(item.date)),
      references: item.references.map(ref => ({
        ...ref,
        citation: reports[ref.href] ?? ref.citation
      }))
    };
  });
}
