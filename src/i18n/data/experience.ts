import { conferences, education, experience, researchProjects } from "@/data/experience";
import { doctoralTheses } from "@/data/publications";
import type { Locale } from "@/i18n/locale";
import type { Conference, ExperienceItem, ResearchProject } from "@/types/content";
import { choose, periodLabel, required, university } from "./shared";
import { terminology } from "./terms";

type RoleText = Pick<ExperienceItem, "title" | "organization" | "description">;
type ProjectText = Pick<ResearchProject, "title" | "organization" | "summary" | "highlights">;

export function getExperience(locale: Locale) {
  if (locale === "en") {
    const withLabel = (item: ExperienceItem) => ({ ...item, typeLabel: item.type });
    return {
      experience: experience.map(withLabel),
      education: education.map(withLabel),
      researchProjects,
      conferences: conferences.map(item => ({ ...item, contributionLabel: item.contribution }))
    };
  }

  const t = choose(locale);
  const term = terminology(locale);
  const jlu = university(locale);
  const physics = t("第一实验物理研究所", "I. Physikalisches Institut");
  const guide = t("武汉高德红外股份有限公司", "Wuhan Guide Infrared Co., Ltd");
  const hubei = t("湖北大学", "Hubei University");
  const phd = doctoralTheses.find(item => item.id === "doctoral-thesis-2025")!.title;
  const roleLabels: Record<ExperienceItem["type"], string> = {
    Research: t("科研", "Forschung"),
    Education: t("教育经历", "Studium und Promotion"),
    Industry: t("企业研发", "Industrie"),
    "Academic service": t("学术服务", "Akademisches Engagement")
  };

  const roles: Record<string, RoleText> = {
    "Postdoctoral Researcher": {
      title: t("博士后研究人员", "Postdoktorand"),
      organization: `${physics} · ${jlu}`,
      description: t(
        "结合激光直写、三维微纳打印、光刻、薄膜沉积和剥离工艺，开发光学微结构与光响应器件。",
        "Ich entwickle optische Mikrostrukturen und lichtempfindliche Bauelemente. Dazu kombiniere ich direktes Laserschreiben, 3D-Mikro- und Nanodruck, Fotolithografie, Dünnschichtabscheidung und Lift-off."
      )
    },
    "Doctoral Researcher": {
      title: t("博士研究生", "Doktorand"),
      organization: `${physics} · ${t("材料研究中心", "Zentrum für Materialforschung")} (ZfM/LaMa) · ${jlu}`,
      description: t(
        "面向智能窗应用，研究 VO₂ 薄膜的应变调控、界面特性与缓冲层设计。同时参与固态电池薄膜负极研究，借助模型薄膜分析负极材料的性能。",
        "Für den Einsatz in intelligenten Fenstern untersuchte ich die Verspannung, die Grenzflächen und das Pufferschichtdesign in VO₂-Schichtsystemen. Außerdem wirkte ich an Studien mit, in denen wir das Verhalten von Dünnschichtanoden für Festkörperbatterien anhand definierter Modellschichten untersuchten."
      )
    },
    "MEMS R&D Engineer": {
      title: t("MEMS 研发工程师", "F&E-Ingenieur für MEMS"),
      organization: guide,
      description: t(
        "依托 8 英寸晶圆生产线，开展非制冷红外探测器仿真、热敏材料研究、MEMS 工艺集成与可制造性评估。参与脑机接口项目的前期研发，设计硅基神经探针并制定制备工艺流程。",
        "In der industriellen 8-Zoll-Waferfertigung simulierte ich ungekühlte Infrarotdetektoren und untersuchte temperaturempfindliche Materialien. Ich wirkte an der MEMS-Prozessintegration mit und bewertete die Herstellbarkeit der Detektoren. In der Frühphase eines Projekts zu Gehirn-Computer-Schnittstellen entwarf ich Neurosonden aus Silizium und plante die Fertigungsabläufe."
      )
    },
    "Visiting Research Student": {
      title: t("访问研究生", "Forschungsaufenthalt während des Masterstudiums"),
      organization: `${physics} · ${jlu}`,
      description: t(
        "利用拉曼光谱研究 Sr、Mg 共掺杂 VO₂ 薄膜的晶体对称性演变。薄膜采用反应磁控溅射法制备。",
        "Mittels Raman-Spektroskopie untersuchte ich, wie sich die Kristallsymmetrie von VO₂-Dünnschichten verändert. Die mit Sr und Mg kodotierten Schichten wurden durch reaktives Magnetronsputtern hergestellt."
      )
    },
    "Graduate Researcher": {
      title: t("硕士研究生", "Forschung im Masterstudium"),
      organization: `${t("功能材料绿色制备与应用教育部重点实验室", "Schwerpunktlabor des chinesischen Bildungsministeriums für umweltverträgliche Herstellung und Anwendung von Funktionsmaterialien")} · ${hubei}`,
      description: t(
        "以 VO₂ 外延薄膜和合金薄膜为研究对象，分析成分、晶体结构和电子结构与金属–绝缘体相变、光学性质及输运行为之间的关系。",
        "An epitaktischen und legierten VO₂-Dünnschichten untersuchte ich, wie Zusammensetzung, Kristall- und Elektronenstruktur mit dem Metall-Isolator-Übergang, den optischen Eigenschaften und dem Transportverhalten zusammenhängen."
      )
    },
    "Doctorate in Natural Sciences (Physics)": {
      title: t("理学博士（物理学）", "Promotion in Physik"),
      organization: `${jlu} · ${t("德国", "Deutschland")}`,
      description: t(
        `2025 年 12 月 16 日，吉森大学数学、计算机科学、物理与地理学部（Fachbereich 07）接受了博士学位论文《${phd}》。`,
        `Die Dissertation „${phd}“ wurde am 16. Dezember 2025 vom Fachbereich 07 angenommen.`
      )
    },
    "M.Sc. · Condensed-matter-related thin-film research": {
      title: t("理学硕士 · 薄膜物理研究", "M.Sc. · Forschung an dünnen Schichten (Physik der kondensierten Materie)"),
      organization: `${hubei} · ${t("中国武汉", "Wuhan, China")}`,
      description: t(
        "硕士学位论文《Pulsed Laser Deposition of High-Quality RuₓV₁₋ₓO₂ Thin Films and Their Properties》。",
        "Masterarbeit „Pulsed Laser Deposition of High-Quality RuₓV₁₋ₓO₂ Thin Films and Their Properties“."
      )
    },
    "B.Sc. · Chemistry and Materials Science": {
      title: t("理学学士 · 化学与材料科学", "B.Sc. · Chemie und Materialwissenschaft"),
      organization: t("湖北工程学院 · 中国孝感", "Hubei Engineering University · Xiaogan, China"),
      description: t("本科阶段学习化学与材料科学。", "Bachelorstudium der Chemie und Materialwissenschaft.")
    }
  };

  const projects: Record<string, ProjectText> = {
    "Laser-written optical microstructures": {
      title: t("激光直写光学微结构", "Lasergeschriebene optische Mikrostrukturen"),
      organization: jlu,
      summary: t(
        "通过可编程激光直写和三维微纳打印制备光响应器件。",
        "Ich fertige lichtempfindliche Bauelemente durch programmierbares direktes Laserschreiben und 3D-Mikro- und Nanodruck."
      ),
      highlights: [
        t("结合光刻胶显影、光刻、薄膜沉积与剥离等工艺。", "Zum Prozess gehören auch das Entwickeln des Fotolacks, Fotolithografie, Dünnschichtabscheidung und Lift-off."),
        t("考察预设几何形状和曝光条件对微型器件响应重复性的影响。", "Ich untersuche, bei welchen vorgegebenen Geometrien und Belichtungsbedingungen die Mikrobauelemente reproduzierbar auf Licht reagieren.")
      ]
    },
    "Strain and interface engineering for VO₂ smart windows": {
      title: t("VO₂ 智能窗的应变调控与界面设计", "Kontrolle der Verspannung und Grenzflächendesign für intelligente Fenster auf VO₂-Basis"),
      organization: `${jlu} · ${t("与 Fraunhofer IST 合作", "Kooperation mit dem Fraunhofer IST")}`,
      summary: t(
        "研究纳米尺度 VO₂ 多层膜的相变行为和光学性能与薄膜应变状态、缓冲层选择之间的关系。",
        "An nanoskaligen VO₂-Mehrschichtsystemen untersuchte ich, wie der Verspannungszustand und die Wahl der Pufferschicht mit dem Phasenübergang und den optischen Eigenschaften zusammenhängen."
      ),
      highlights: [
        t("建立薄膜结构与性能之间的关系，为功能层和缓冲层的选材提供依据。", "Aus den Struktur-Eigenschafts-Beziehungen leitete ich Kriterien für die Auswahl der Funktions- und Pufferschichten ab."),
        t("评估在保持热致变色性能的前提下降低沉积温度与生产成本的可行途径。", "Ich prüfte, wie sich Abscheidetemperatur und Herstellungskosten senken lassen, ohne die thermochromen Eigenschaften zu beeinträchtigen.")
      ]
    },
    "Charge transport in p-type-doped β-Ga₂O₃": {
      title: t("p 型掺杂 β-Ga₂O₃ 中的电荷输运", "Ladungstransport in p-dotiertem β-Ga₂O₃"),
      organization: jlu,
      summary: t(
        "研究 p 型掺杂 β-Ga₂O₃ 单晶的结构与晶体学特征对电子输运的影响。",
        "Im Mittelpunkt stand die Frage, wie sich die kristallografischen Eigenschaften p-dotierter β-Ga₂O₃-Einkristalle auf den elektronischen Transport auswirken."
      ),
      highlights: [
        t("结合结构表征与电学测量，分析晶体结构和输运性质之间的关系。", "Dazu führte ich die Ergebnisse der Strukturanalyse und der elektrischen Messungen zusammen."),
        t("评估该材料体系在下一代半导体技术中的应用潜力。", "Ich bewertete das Potenzial des Materials für künftige Halbleiteranwendungen.")
      ]
    },
    "Thin-film and silicon-nitride anodes for solid-state batteries": {
      title: t("固态电池用薄膜负极与氮化硅负极", "Dünnschicht- und Siliziumnitridanoden für Festkörperbatterien"),
      organization: `${jlu} · ${t("与 Jürgen Janek 课题组合作", "Kooperation mit der Arbeitsgruppe von Jürgen Janek")}`,
      summary: t(
        "构建成分、膜厚等参数可控的薄膜模型体系，探索适用于锂离子电池和全固态电池的氮化硅负极设计。",
        "Für Lithium-Ionen- und Festkörperbatterien arbeitete ich an definierten Dünnschichtmodellen und an Konzepten für Anoden aus Siliziumnitrid."
      ),
      highlights: [
        t("建立可重复的薄膜模型负极制备工艺。", "Ich entwickelte Verfahren zur reproduzierbaren Herstellung dünner Schichten als Modellanoden."),
        t("考察成分、结构、膜厚和界面对负极性能的影响。", "Ich untersuchte, wie Zusammensetzung, Struktur, Schichtdicke und Grenzflächen das Verhalten der Anoden beeinflussen."),
        t("参与 SiNₓ 基负极研究，相关成果见美国电化学学会（ECS）会议摘要。", "Ich wirkte an einer Studie zu SiNₓ-basierten Anoden mit. Die Ergebnisse sind in einem ECS-Tagungsabstract zusammengefasst.")
      ]
    },
    "Silicon neural probes for brain–computer interfaces": {
      title: t("用于脑机接口的硅基神经探针", "Neurosonden aus Silizium für Gehirn-Computer-Schnittstellen"),
      organization: `${guide} · ${t("MEMS 部门", "MEMS-Abteilung")}`,
      summary: t(
        "开展侵入式硅基神经探针（Michigan 型）的初步设计，评估制备工艺的可行性。",
        "Ich erarbeitete erste Entwürfe für invasive Silizium-Neurosonden vom Michigan-Typ und prüfte, ob sie sich fertigen ließen."
      ),
      highlights: [
        t("使用 CAD 设计 8 通道和 16 通道神经探针结构，并制定制备工艺流程。", "Mit CAD entwarf ich Sonden mit 8 und 16 Kanälen. Für beide Varianten legte ich den Fertigungsablauf fest."),
        t("评估现有设备能否满足制备要求，审查探针结构的应力仿真结果，并确定光刻掩模版的设计要求。", "Ich prüfte die Umsetzbarkeit mit den vorhandenen Anlagen, wertete die Simulationen der mechanischen Spannungen aus und legte die Anforderungen an das Fotomaskendesign fest."),
        t("完成 CAD 设计和工艺方案评审，离职前将设计资料移交给制备团队。", "Vor meinem Ausscheiden schloss ich die Prüfung der CAD-Entwürfe und Prozesspläne ab und übergab die Entwürfe an das Fertigungsteam.")
      ]
    },
    "MEMS and uncooled infrared detectors": {
      title: t("MEMS 与非制冷红外探测器", "MEMS und ungekühlte Infrarotdetektoren"),
      organization: guide,
      summary: t(
        "依托晶圆生产线开展非制冷红外探测器及其制备工艺的研发。",
        "In der industriellen Waferfertigung arbeitete ich an der Entwicklung ungekühlter Infrarotdetektoren und der zugehörigen Fertigungsprozesse."
      ),
      highlights: [
        t("评估 MEMS 几何结构、热敏材料和制备参数对探测器性能的影响。", "Ich bewertete den Einfluss der MEMS-Geometrie, der temperaturempfindlichen Materialien und der Fertigungsparameter auf die Leistungsfähigkeit der Detektoren."),
        t("参与 PVD 和 CVD 薄膜沉积、光刻、图形化及 MEMS 工艺集成。", "Ich wirkte bei der Schichtabscheidung mittels PVD und CVD, der Fotolithografie, der Strukturierung und der MEMS-Prozessintegration mit.")
      ]
    },
    "Electronic structure and phase transitions in VO₂ alloys": {
      title: t("VO₂ 合金的电子结构与相变", "Elektronenstruktur und Phasenübergänge in VO₂-Legierungen"),
      organization: hubei,
      summary: t(
        "以 VO₂ 外延薄膜和合金薄膜为模型体系，研究关联半导体的物理性质。",
        "Ich untersuchte epitaktische und legierte VO₂-Dünnschichten als Modellsysteme für korrelierte Halbleiter."
      ),
      highlights: [
        t("通过 Ru 合金化、Hf/W 共掺杂以及应变和缺陷调控，改变 VO₂ 的相变行为。", "Um den Phasenübergang gezielt zu beeinflussen, legierte ich VO₂ mit Ru oder dotierte es mit Hf und W. Weitere Ansätze waren die Kontrolle der Verspannung und der Defekte."),
        t("综合运用结构、光谱、电学与光学表征手段。", "Ich kombinierte strukturelle, spektroskopische, elektrische und optische Untersuchungen."),
        t("将上述材料调控方法拓展到热致变色窗和红外敏感器件研究中。", "Diese Ansätze zur gezielten Einstellung der Materialeigenschaften übertrug ich auf thermochrome Fenster und infrarotempfindliche Bauelemente.")
      ]
    }
  };

  const meetings: Record<string, string> = {
    "International Symposium on Energy and Information Materials and Nanotechnology and Sino-German Bilateral Workshop on VO₂-Based Energy-Saving Coatings": t(
      "能源与信息材料及纳米技术国际研讨会暨中德 VO₂ 基节能涂层双边研讨会",
      "Internationales Symposium zu Energie- und Informationsmaterialien sowie Nanotechnologie mit deutsch-chinesischem Workshop zu energiesparenden Beschichtungen auf VO₂-Basis"
    ),
    "Sino-German Workshop": t("中德研讨会", "Deutsch-chinesischer Workshop"),
    "DPG Conference": t("德国物理学会（DPG）会议", "DPG-Tagung"),
    "6th International Conference on Energy Materials and Nanotechnology and Sino-German Bilateral Symposium on Energy-Saving Coatings": t(
      "第六届能源材料与纳米技术国际会议暨中德节能涂层双边研讨会",
      "6. Internationale Konferenz zu Energiematerialien und Nanotechnologie mit deutsch-chinesischem Symposium zu energiesparenden Beschichtungen"
    ),
    "18th International Conference on Plasma Surface Engineering": t("第十八届国际等离子体表面工程会议", "18. Internationale Konferenz für Plasmaoberflächentechnik"),
    "22nd National Conference on Semiconductor Physics · 10–11 July": t("第二十二届全国半导体物理学术会议 · 7 月 10 日至 11 日", "22. Nationale Konferenz für Halbleiterphysik · 10.–11. Juli")
  };

  const locations: Record<string, string> = {
    "Wuhan, China": t("中国武汉", "Wuhan, China"),
    "Giessen, Germany": t("德国吉森", "Gießen, Deutschland"),
    "Regensburg, Germany": t("德国雷根斯堡", "Regensburg, Deutschland"),
    "Berlin, Germany": t("德国柏林", "Berlin, Deutschland"),
    "Dresden, Germany": t("德国德累斯顿", "Dresden, Deutschland"),
    "Erfurt, Germany": t("德国埃尔福特", "Erfurt, Deutschland"),
    "Hangzhou, China": t("中国杭州", "Hangzhou, China")
  };

  const formats: Record<Conference["contribution"], string> = {
    "Oral presentation": t("口头报告", "Vortrag"),
    Poster: t("墙报展示", "Posterbeitrag")
  };

  const timeline = (item: ExperienceItem) => ({
    ...item,
    ...required(roles, item.title),
    period: periodLabel(item.period, locale),
    typeLabel: roleLabels[item.type]
  });

  return {
    experience: experience.map(timeline),
    education: education.map(timeline),
    researchProjects: researchProjects.map(item => {
      const fields = required(projects, item.title);
      if (fields.highlights.length !== item.highlights.length) {
        throw new Error(`Incomplete ${locale} project: ${item.title}`);
      }
      return { ...item, ...fields, period: periodLabel(item.period, locale), tags: item.tags.map(term) };
    }),
    conferences: conferences.map(item => ({
      ...item,
      title: required(meetings, item.title),
      location: required(locations, item.location),
      contributionLabel: formats[item.contribution]
    }))
  };
}
