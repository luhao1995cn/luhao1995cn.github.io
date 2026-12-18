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
    Education: t("教育", "Studium"),
    Industry: t("企业研发", "Industrie"),
    "Academic service": t("学术服务", "Akademisches Engagement")
  };

  const roles: Record<string, RoleText> = {
    "Postdoctoral Researcher": {
      title: t("博士后研究人员", "Postdoktorand"),
      organization: `${physics} · ${jlu}`,
      description: t(
        "结合激光直写、三维微纳打印、光刻、薄膜沉积和剥离工艺，开发光学微结构与功能性光响应器件。",
        "Ich entwickle optische Mikrostrukturen und lichtempfindliche Bauelemente. Dazu kombiniere ich direktes Laserschreiben, 3D-Mikro- und Nanodruck, Fotolithografie, Dünnschichtabscheidung und Lift-off."
      )
    },
    "Doctoral Researcher": {
      title: t("博士研究生", "Doktorand"),
      organization: `${physics} · ${t("材料研究中心", "Zentrum für Materialforschung")} (ZfM/LaMa) · ${jlu}`,
      description: t(
        "研究 VO₂ 薄膜体系中的应变、界面与缓冲层设计，并参与可控薄膜负极研究，探讨材料机制在智能窗和固态电池中的作用。",
        "Ich untersuchte Dehnung, Grenzflächen und Pufferschichten in VO₂-Schichtsystemen und arbeitete an definierten Dünnschichtanoden mit. Im Fokus standen die Materialmechanismen in intelligenten Fenstern und Festkörperbatterien."
      )
    },
    "MEMS R&D Engineer": {
      title: t("MEMS 研发工程师", "Entwicklungsingenieur für MEMS"),
      organization: guide,
      description: t(
        "在工业化 8 英寸晶圆生产环境中，从事非制冷红外探测器仿真、热敏材料研究、MEMS 工艺集成与可制造性评估。在脑机接口项目前期，负责设计硅基神经探针及其制备工艺流程。",
        "In der industriellen 8-Zoll-Waferfertigung arbeitete ich an der Simulation ungekühlter Infrarotdetektoren, an thermosensitiven Materialien, der MEMS-Prozessintegration und der Bewertung der Herstellbarkeit. Für ein Projekt zu Gehirn-Computer-Schnittstellen entwarf ich in der Frühphase Siliziumsonden und die zugehörigen Fertigungsabläufe."
      )
    },
    "Visiting Research Student": {
      title: t("访问研究生", "Forschungsaufenthalt im Studium"),
      organization: `${physics} · ${jlu}`,
      description: t(
        "研究通过反应磁控溅射制备的 Sr、Mg 共掺杂 VO₂ 薄膜，并用拉曼光谱分析其结构对称性的演变。",
        "An Sr- und Mg-kodotierten VO₂-Dünnschichten aus reaktivem Magnetronsputtern untersuchte ich mittels Raman-Spektroskopie, wie sich die Struktursymmetrie verändert."
      )
    },
    "Graduate Researcher": {
      title: t("硕士研究生", "Forschung im Masterstudium"),
      organization: `${t("功能材料绿色制备与应用教育部重点实验室", "Schwerpunktlabor des chinesischen Bildungsministeriums für umweltverträgliche Herstellung und Anwendung von Funktionsmaterialien")} · ${hubei}`,
      description: t(
        "研究外延及合金化 VO₂ 薄膜，分析成分、晶体结构和电子结构与金属–绝缘体相变、光学性质及输运行为之间的关系。",
        "An epitaktischen und legierten VO₂-Dünnschichten untersuchte ich, wie Zusammensetzung, Kristall- und Elektronenstruktur mit dem Metall-Isolator-Übergang, den optischen Eigenschaften und dem Transportverhalten zusammenhängen."
      )
    },
    "Doctorate in Natural Sciences (Physics)": {
      title: t("理学博士（物理学）", "Promotion in den Naturwissenschaften (Physik)"),
      organization: `${jlu} · ${t("德国", "Deutschland")}`,
      description: t(
        `博士学位论文《${phd}》，于 2025 年 12 月 16 日获第 07 学部接收。`,
        `Die Dissertation „${phd}“ wurde am 16. Dezember 2025 vom Fachbereich 07 angenommen.`
      )
    },
    "M.Sc. · Condensed-matter-related thin-film research": {
      title: t("理学硕士 · 凝聚态相关薄膜研究", "M.Sc. · Dünnschichtforschung im Bereich der kondensierten Materie"),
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
        "通过可编程激光直写和三维微纳打印制备功能性光响应器件。",
        "Fertigung lichtempfindlicher Bauelemente durch programmierbares direktes Laserschreiben und 3D-Mikro- und Nanodruck."
      ),
      highlights: [
        t("结合光刻胶显影、光刻、薄膜沉积与剥离工艺。", "Kombination von Fotolackentwicklung, Fotolithografie, Dünnschichtabscheidung und Lift-off."),
        t("研究如何通过几何编程和曝光条件控制获得可重复的微型器件响应。", "Zusammenhang zwischen programmierter Geometrie, Belichtungsbedingungen und reproduzierbarer Signalantwort von Mikrobauelementen.")
      ]
    },
    "Strain and interface engineering for VO₂ smart windows": {
      title: t("面向 VO₂ 智能窗的应变与界面工程", "Dehnungs- und Grenzflächenengineering für intelligente Fenster auf VO₂-Basis"),
      organization: `${jlu} · ${t("与 Fraunhofer IST 合作", "Kooperation mit dem Fraunhofer IST")}`,
      summary: t(
        "研究纳米尺度 VO₂ 多层结构中应变状态、缓冲层、相变行为和光学性能之间的关系。",
        "Zusammenhänge zwischen Dehnungszustand, Pufferschichten, Phasenübergang und optischen Eigenschaften in nanoskaligen VO₂-Mehrschichtsystemen."
      ),
      highlights: [
        t("建立用于选择功能层与缓冲层的结构–性能关系。", "Erarbeitung von Struktur-Eigenschafts-Beziehungen zur Auswahl von Funktions- und Pufferschichten."),
        t("评估保持热致变色性能并降低沉积温度与生产成本的可行途径。", "Bewertung von Verfahren zur Senkung der Abscheidetemperatur und der Herstellungskosten bei Erhalt der thermochromen Eigenschaften.")
      ]
    },
    "Charge transport in p-type-doped β-Ga₂O₃": {
      title: t("p 型掺杂 β-Ga₂O₃ 中的电荷输运", "Ladungstransport in p-dotiertem β-Ga₂O₃"),
      organization: jlu,
      summary: t(
        "分析单晶结构及晶体学特征对 p 型掺杂 β-Ga₂O₃ 中电子输运的影响。",
        "Analyse des Einflusses von Einkristallstruktur und kristallografischen Merkmalen auf den elektronischen Transport in p-dotiertem β-Ga₂O₃."
      ),
      highlights: [
        t("结合结构与电学表征。", "Kombination struktureller und elektrischer Charakterisierung."),
        t("评估该材料体系在下一代半导体技术中的应用潜力。", "Bewertung des Materialsystems im Hinblick auf Anwendungen in der nächsten Halbleitergeneration.")
      ]
    },
    "Thin-film and silicon-nitride anodes for solid-state batteries": {
      title: t("固态电池用薄膜负极与氮化硅负极", "Dünnschicht- und Siliziumnitridanoden für Festkörperbatterien"),
      organization: `${jlu} · ${t("与 Jürgen Janek 课题组合作", "Kooperation mit der Arbeitsgruppe von Jürgen Janek")}`,
      summary: t(
        "面向锂离子电池与全固态电池研究，构建精确可控的薄膜模型体系并探索氮化硅负极方案。",
        "Definierte Dünnschichtmodellsysteme und Anodenkonzepte auf Siliziumnitridbasis für Lithium-Ionen- und Festkörperbatterien."
      ),
      highlights: [
        t("建立模型负极薄膜的可重复制备工艺。", "Entwicklung reproduzierbarer Verfahren zur Herstellung von Modellanodenschichten."),
        t("研究材料行为对成分、结构、厚度与界面的依赖关系。", "Untersuchung des Einflusses von Zusammensetzung, Struktur, Schichtdicke und Grenzflächen auf das Materialverhalten."),
        t("参与 SiNₓ 基负极研究，相关工作见 ECS 会议摘要。", "Mitarbeit an der in einem ECS-Tagungsabstract vorgestellten Forschung zu SiNₓ-basierten Anoden.")
      ]
    },
    "Silicon neural probes for brain–computer interfaces": {
      title: t("用于脑机接口的硅基神经探针", "Neurale Siliziumsonden für Gehirn-Computer-Schnittstellen"),
      organization: `${guide} · ${t("MEMS 部门", "MEMS-Abteilung")}`,
      summary: t(
        "开展侵入式 Michigan 型硅基神经探针的前期设计与制备可行性研究。",
        "Vorentwurf invasiver neuronaler Siliziumsonden vom Michigan-Typ und Prüfung der fertigungstechnischen Machbarkeit."
      ),
      highlights: [
        t("使用 CAD 设计 8 通道和 16 通道神经探针结构，并制定制备工艺流程。", "CAD-Entwurf von Sonden mit 8 und 16 Kanälen sowie Ausarbeitung der Fertigungsabläufe."),
        t("评估现有设备的制备可行性，审查结构应力仿真结果并确定光刻掩模版设计要求。", "Prüfung der Machbarkeit mit dem vorhandenen Anlagenpark, Auswertung von Simulationen der mechanischen Spannungen und Festlegung der Anforderungen an die Fotomasken."),
        t("完成 CAD 设计与工艺方案评审，并在离职前将设计移交给制备团队。", "Abschluss der Prüfung von CAD-Entwürfen und Prozessplänen sowie Übergabe der Entwürfe an das Fertigungsteam vor meinem Ausscheiden.")
      ]
    },
    "MEMS and uncooled infrared detectors": {
      title: t("MEMS 与非制冷红外探测器", "MEMS und ungekühlte Infrarotdetektoren"),
      organization: guide,
      summary: t(
        "在工业化晶圆制造环境中开展非制冷红外探测器的器件与工艺开发。",
        "Bauelement- und Prozessentwicklung für ungekühlte Infrarotdetektoren in der industriellen Waferfertigung."
      ),
      highlights: [
        t("评估 MEMS 几何结构、热敏材料和制备参数对探测器性能的影响。", "Bewertung des Einflusses von MEMS-Geometrie, thermosensitiven Materialien und Fertigungsparametern auf die Detektorleistung."),
        t("参与 PVD/CVD 沉积、光刻、图形化与 MEMS 工艺集成。", "Mitarbeit bei PVD/CVD-Abscheidung, Fotolithografie, Strukturierung und MEMS-Prozessintegration.")
      ]
    },
    "Electronic structure and phase transitions in VO₂ alloys": {
      title: t("VO₂ 合金的电子结构与相变", "Elektronenstruktur und Phasenübergänge in VO₂-Legierungen"),
      organization: hubei,
      summary: t(
        "以外延及合金化 VO₂ 薄膜为模型体系研究关联半导体。",
        "Epitaktische und legierte VO₂-Dünnschichten als Modellsysteme für korrelierte Halbleiter."
      ),
      highlights: [
        t("通过 Ru、Hf/W 合金化以及应变和缺陷调控改变相变行为。", "Gezielte Einstellung des Phasenübergangs durch Legieren mit Ru und Hf/W sowie durch Dehnungs- und Defektkontrolle."),
        t("综合运用结构、光谱、电学与光学表征手段。", "Kombination struktureller, spektroskopischer, elektrischer und optischer Charakterisierung."),
        t("将材料调控策略拓展至热致变色窗和红外敏感器件。", "Übertragung des Materialkonzepts auf thermochrome Fenster und infrarotempfindliche Bauelemente.")
      ]
    }
  };

  const meetings: Record<string, string> = {
    "International Symposium on Energy and Information Materials and Nanotechnology and Sino-German Bilateral Workshop on VO₂-Based Energy-Saving Coatings": t(
      "能源与信息材料及纳米技术国际研讨会暨中德 VO₂ 基节能涂层双边研讨会",
      "Internationales Symposium für Energie- und Informationsmaterialien und Nanotechnologie mit deutsch-chinesischem Workshop zu energiesparenden Beschichtungen auf VO₂-Basis"
    ),
    "Sino-German Workshop": t("中德研讨会", "Deutsch-chinesischer Workshop"),
    "DPG Conference": t("德国物理学会（DPG）会议", "DPG-Tagung"),
    "6th International Conference on Energy Materials and Nanotechnology and Sino-German Bilateral Symposium on Energy-Saving Coatings": t(
      "第六届能源材料与纳米技术国际会议暨中德节能涂层双边研讨会",
      "6. Internationale Konferenz für Energiematerialien und Nanotechnologie mit deutsch-chinesischem Symposium zu energiesparenden Beschichtungen"
    ),
    "18th International Conference on Plasma Surface Engineering": t("第十八届国际等离子体表面工程会议", "18. Internationale Konferenz für Plasmaoberflächentechnik"),
    "22nd National Conference on Semiconductor Physics · 10–11 July": t("第二十二届全国半导体物理学术会议 · 7 月 10–11 日", "22. Nationale Konferenz für Halbleiterphysik · 10.–11. Juli")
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
