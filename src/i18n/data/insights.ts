import { insights } from "@/data/insights";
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
        "我应邀作了关于 VO₂ 薄膜与智能窗涂层的报告。来自斯洛文尼亚的 Janez Kovač 教授也在本期沙龙作了报告。",
        "Neben Professor Janez Kovač aus Slowenien war ich als Referent eingeladen. Mein Vortrag behandelte VO₂-Dünnschichten und Beschichtungen für intelligente Fenster."
      ),
      imageAlt: t("Lu Hao 在武汉纺织大学作 VO₂ 薄膜结构专题报告", "Lu Hao bei seinem Vortrag über VO₂-Dünnschichtstrukturen an der Wuhan Textile University")
    },
    "sino-german-academic-meeting-giessen": {
      title: t("在吉森举办的中德学术交流会", "Deutsch-chinesisches Wissenschaftstreffen in Gießen"),
      excerpt: t(
        "回顾我参与筹办吉森中德学术交流会的经历，以及会上介绍的激光直写太赫兹响应器件研究新进展。",
        "Ein Rückblick auf die Organisation des bilateralen Treffens in Gießen und meinen Vortrag über unsere neuesten Arbeiten an lasergeschriebenen Bauelementen, die auf Terahertzstrahlung reagieren."
      ),
      imageAlt: t("2026 年吉森中德学术交流会与会人员", "Teilnehmende des deutsch-chinesischen Wissenschaftstreffens 2026 in Gießen")
    },
    "across-chinas-battery-landscape": {
      title: t("走访中国电池产业与科研一线的思考", "Batterieforschung in China – Eindrücke aus Wissenschaft und Industrie"),
      excerpt: t(
        "走访国内高校、科研机构和企业后，我对中国固态电池领域的快速发展有了五点思考。",
        "Fünf Beobachtungen zur raschen Entwicklung von Festkörperbatterien in China, gewonnen bei Besuchen in Forschungseinrichtungen und Unternehmen."
      ),
      imageAlt: t("访问团成员在北京合影", "Mitglieder der Delegation in Peking")
    },
    "Sino-German-Workshop-on-VO-Based-Energy-Saving-Coatings-and-Smart-Sensing-Materials": {
      title: t("中德 VO₂ 基节能涂层与智能传感材料研讨会", "Deutsch-chinesischer Workshop zu energiesparenden Beschichtungen auf VO₂-Basis und intelligenten Sensormaterialien"),
      excerpt: t(
        "本次研讨会围绕 VO₂ 功能涂层、相变物理、薄膜技术和红外传感展开交流。",
        "Im Mittelpunkt standen funktionelle VO₂-Beschichtungen, die Physik der Phasenübergänge, Dünnschichttechnologien und Infrarotsensorik."
      ),
      imageAlt: t("Lu Hao 在研讨会上介绍非制冷红外探测器研究", "Lu Hao stellt auf einem Workshop Forschungsergebnisse zu ungekühlten Infrarotdetektoren vor")
    },
    "laser-direct-writing-with-nanoscript": {
      title: t("用 NanoScript 实现激光直写——从轨迹编程到材料响应", "Direktes Laserschreiben mit NanoScript – von der programmierten Bahn zur Materialantwort"),
      excerpt: t(
        "设计几何形状、扫描轨迹与曝光参数如何影响激光与材料的相互作用？",
        "Wie Geometrie, Scanbahnen und Belichtungsparameter die Wechselwirkung zwischen Laser und Material bestimmen."
      ),
      imageAlt: t("激光直写放射状微结构的扫描电子显微镜图像", "Rasterelektronenmikroskopische Aufnahme einer lasergeschriebenen radialen Mikrostruktur")
    },
    "Practical-Lessons-from-Working-with-Vacuum-Deposition-Systems": {
      title: t("真空沉积系统的使用经验", "Erfahrungen aus der Praxis mit Vakuumbeschichtungsanlagen"),
      excerpt: t(
        "记录脉冲激光沉积、离子束溅射和反应沉积工艺中的实践经验，探讨腔体使用历史与工艺漂移。",
        "Beobachtungen zu PLD, Ionenstrahlsputtern und reaktiven Prozessen sowie zum Einfluss der Kammervorgeschichte und zur Prozessdrift."
      )
    },
    "vo2-reversible-thermal-buffer": {
      title: t("VO₂ 能为微尺度热点提供可逆的热缓冲吗？", "Eignet sich VO₂ als reversibler Wärmepuffer für mikroskopische Hotspots?"),
      excerpt: t(
        "从器件应用角度探讨 VO₂ 作为局部、瞬态、可逆热缓冲材料的可能性。",
        "Aus Sicht der Bauelemententwicklung betrachte ich, wie sich VO₂ lokal und vorübergehend als reversibler Wärmepuffer einsetzen lässt."
      )
    },
    "why-enhance-tcr": {
      title: t("为什么要提高电阻温度系数（TCR）？", "Warum den Temperaturkoeffizienten des Widerstands (TCR) erhöhen?"),
      excerpt: t(
        "从微测辐射热计的系统性能出发，探讨提高电阻温度系数的意义。",
        "Welche Rolle ein höherer Temperaturkoeffizient des Widerstands für die Leistungsfähigkeit eines Mikrobolometers als Gesamtsystem spielt."
      ),
      imageAlt: t("TCR 提高与红外探测器性能之间的关系示意图", "Zusammenhang zwischen einem höheren TCR und der Leistungsfähigkeit eines Infrarotdetektors")
    },
    "vo2-thermal-hysteresis-landau-view": {
      title: t("从朗道自由能看 VO₂ 的热滞回现象", "Warum VO₂ thermische Hysterese zeigt – eine Betrachtung anhand der Landau-Theorie"),
      excerpt: t(
        "从自由能的角度简析热滞回的成因，以及金属元素掺杂如何抑制热滞回。",
        "Anhand der freien Energie lässt sich erklären, wie thermische Hysterese entsteht und wie die Dotierung mit Metallen sie abschwächen kann."
      )
    },
    "microbolometers-101": {
      title: t("微测辐射热计入门——MEMS 参数、TCR/NETD 与 VO₂ 滞回", "Grundlagen der Mikrobolometrie – MEMS-Parameter, TCR/NETD und Hysterese in VO₂"),
      excerpt: t(
        "从公式推导入手，介绍微测辐射热计的响应特性及热敏电阻滞回对器件的影响。",
        "Eine Herleitung der Signalantwort eines Mikrobolometers und der Auswirkungen einer Hysterese im Thermistor."
      )
    },
    "phd-thesis-defense": {
      title: t("博士学位论文答辩", "Verteidigung meiner Dissertation"),
      excerpt: t(
        "完成了关于 VO₂ 薄膜结构中应变工程与缓冲层设计的博士论文。",
        "Abschluss meiner Dissertation über Dehnungsengineering und die Auslegung von Pufferschichten in VO₂-Dünnschichtstrukturen."
      ),
      imageAlt: t("Lu Hao 博士论文答辩现场", "Foto von der Dissertationsverteidigung von Lu Hao")
    },
    "emergent-machine-consciousness-hypothesis": {
      title: t("硬件层随机扰动与机器意识的涌现", "Emergenz maschinellen Bewusstseins durch stochastische Störungen auf Hardwareebene"),
      excerpt: t(
        "提出一种探索性假说，讨论硬件层面的随机扰动与机器行为涌现之间可能存在的联系。",
        "Eine spekulative Hypothese zum Zusammenhang zwischen stochastischen Störungen auf Hardwareebene und emergentem Maschinenverhalten."
      ),
      imageAlt: t("机器意识涌现假说的抽象示意图", "Abstrakte Darstellung zur Hypothese des maschinellen Bewusstseins")
    },
    "Scripts-developed-during-my-PhD-automated-Raman-measurements-and-XRR-data-fitting": {
      title: t("博士期间编写的脚本——自动化测量与 XRR 拟合", "Skripte aus meiner Promotionszeit für automatisierte Messungen und XRR-Anpassungen"),
      excerpt: t(
        "介绍如何用 Python 实现与温度控制同步的测量，并基于 Parratt 方法拟合 X 射线反射率（XRR）数据。",
        "Praktische Python-Verfahren zur Synchronisation von Messungen mit der Temperaturregelung und zur Anpassung von XRR-Daten nach Parratt."
      )
    },
    "se-modeling-vo2-thin-films": {
      title: t("VO₂ 薄膜的光谱椭偏建模", "Modellierung von VO₂-Dünnschichten mittels spektroskopischer Ellipsometrie"),
      excerpt: t(
        "从实际应用出发，介绍 VO₂ 绝缘相与金属相的光学模型。",
        "Ein praxisnaher Überblick über optische Modelle für die isolierende und die metallische Phase von VO₂."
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
        citation: reports[ref.href] ?? ref.citation.replace("doctoral thesis", t("博士学位论文", "Dissertation"))
      }))
    };
  });
}
