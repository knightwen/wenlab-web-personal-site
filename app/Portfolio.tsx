"use client";

import { InspectionSketch } from "./projects/inspection/InspectionSketch";
import { EngineeringVisual } from "./projects/EngineeringVisual";
import { useEffect, useState } from "react";

type Locale = "zh" | "en";

const copy = {
  zh: {
    pageTitle: "周文 · 计算土木工程师",
    brandMark: "周",
    homeLabel: "周文的首页",
    navLabel: "主导航",
    languageLabel: "切换语言",
    chineseOption: "中文",
    englishOption: "英文",
    experimentLabel: "试验中",
    resumeLabel: "履历",
    location: "澳大利亚 · 阿德莱德",
    nav: [
      ["首页", "#home"],
      ["项目", "#work"],
      ["关于", "#about"],
      ["履历", "#resume"],
    ],
    name: "周文",
    degree: "科廷大学土木工程博士",
    headline: "我擅长有限元仿真与结构动力分析，能独立开发工程管理与计算工具。",
    compactHeadline: "有限元与结构动力分析，独立开发工程工具。",
    viewWork: "查看精选项目",
    readStory: "了解我的经历",
    workTitle: "精选项目",
    projects: [
      {
        visual: "field",
        kind: "mech",
        type: "有限元仿真",
        title: "桥梁与钢结构有限元建模",
        description: "查看怒江大桥成桥与最大悬臂阶段，以及钢结构、料斗和溜槽的三维模型。",
        tags: ["MIDAS Civil", "SPACE GASS"],
        action: "查看项目介绍",
        href: "/projects/finite-elements",
      },
      {
        visual: "wave",
        kind: "mech",
        type: "动力系统构建与求解",
        title: "多自由度系统响应分析",
        description: "建立运动方程，用 MATLAB 和 Python 求解结构动力响应。",
        tags: ["MATLAB", "Python"],
        action: "查看项目介绍",
        href: "/projects/structural-dynamics",
      },
      {
        visual: "management",
        kind: "code",
        type: "工程软件",
        title: "工程项目工作流工具",
        description:
          "检索历史工程资料，按周维护在办项目台账，将现场检查记录编制成报告。",
        tags: ["React", "Python", "Word"],
        action: "查看项目介绍",
        href: "/projects/management",
      },
      {
        visual: "inspection",
        kind: "code",
        type: "三维巡检",
        title: "结构巡检建模与缺陷标注",
        description:
          "从平面草图建立结构模型，在三维视图中标注裂缝与缺陷，并将照片和备注关联到具体墙面。",
        tags: ["Three.js", "React", "TypeScript"],
        action: "查看项目介绍",
        href: "/projects/inspection",
      },
    ],
    exploreEyebrow: "正在探索",
    exploreTitle: "人工智能在工程工作中的应用",
    exploreText:
      "正在探索如何用人工智能检索工程资料、整理信息，并自动处理重复任务。目前处于实验阶段，我会诚实记录有效的部分与真实限制。",
    aboutEyebrow: "工作经历",
    aboutTitle: "澳洲矿业项目",
    aboutBody: "我参与过澳洲矿业公司的工程项目，涉及钢结构、仓库和冲洗平台。",
    educationTitle: "教育经历",
    education: [
      ["本科", "土木工程学士", "优秀毕业生"],
      ["硕士", "土木工程硕士", "优秀毕业生"],
      ["博士", "科廷大学 · 土木工程博士", "校长表彰奖"],
    ],
    resumeEyebrow: "专业能力",
    resumeTitle: "一套跨越工程分析与数字产品的能力组合。",
    skillGroups: [
      ["工程分析", ["工程力学", "ANSYS 有限元分析", "结构动力学", "模型验证"]],
      ["科学计算", ["MATLAB 矩阵运算", "Python 科学编程", "微分方程求解", "数值仿真", "数据可视化"]],
      ["软件开发", ["React 界面开发", "Next.js 全栈开发", "PostgreSQL 数据库", "接口集成", "工程工具开发"]],
    ],
    resumeNote: "完整履历、论文与项目清单将在下一版接入。",
    contactEyebrow: "联系我",
    contactTitle: "寻找计算工程、工程软件与数字工程方向的机会。",
    contactText:
      "如果你正在解决一个需要工程理解、数值方法和软件能力共同参与的问题，我很愿意交流。",
    contactButton: "联系方式即将接入",
    footer: "力学分析、科学计算与工程软件开发。",
  },
  en: {
    pageTitle: "Wen Zhou — Computational Civil Engineer",
    brandMark: "W",
    homeLabel: "Wen Zhou home",
    navLabel: "Primary navigation",
    languageLabel: "Language switcher",
    chineseOption: "Chinese",
    englishOption: "English",
    experimentLabel: "EXPERIMENTAL",
    resumeLabel: "CV",
    location: "Adelaide, Australia",
    nav: [
      ["Home", "#home"],
      ["Work", "#work"],
      ["About", "#about"],
      ["Resume", "#resume"],
    ],
    name: "Wen Zhou",
    degree: "PhD in Civil Engineering, Curtin University",
    headline: "I specialise in FEA and structural dynamics and independently build engineering management and calculation tools.",
    compactHeadline: "Structural simulation and engineering tools",
    viewWork: "Explore selected work",
    readStory: "Read my story",
    workTitle: "Selected Projects",
    projects: [
      {
        visual: "field",
        kind: "mech",
        type: "Finite Element Simulation",
        title: "Bridge and Steel Structure Finite Element Models",
        description: "Explore the Nujiang Bridge at its completed and maximum cantilever stages, along with 3D models of steel frames, hoppers and chutes.",
        tags: ["MIDAS Civil", "SPACE GASS"],
        action: "Read project overview",
        href: "/projects/finite-elements",
      },
      {
        visual: "wave",
        kind: "mech",
        type: "Dynamic System Modelling and Solution",
        title: "Multi-degree-of-freedom System Response",
        description: "Formulating equations of motion and solving them in MATLAB and Python.",
        tags: ["MATLAB", "Python"],
        action: "Read project overview",
        href: "/projects/structural-dynamics",
      },
      {
        visual: "management",
        kind: "code",
        type: "Engineering Software",
        title: "Engineering Project Workflow Tools",
        description:
          "Search past project records, maintain a weekly project register and compile field inspection reports.",
        tags: ["React", "Python", "Word"],
        action: "Read project overview",
        href: "/projects/management",
      },
      {
        visual: "inspection",
        kind: "code",
        type: "3D Inspection",
        title: "Structural Inspection Modelling and Defect Mapping",
        description:
          "Build a structural model from a plan sketch, map defects in 3D and attach photographs and notes to individual wall faces.",
        tags: ["Three.js", "React", "TypeScript"],
        action: "Read project overview",
        href: "/projects/inspection",
      },
    ],
    exploreEyebrow: "CURRENTLY EXPLORING",
    exploreTitle: "AI-assisted engineering workflows",
    exploreText:
      "Exploring how AI APIs can improve engineering knowledge retrieval, information organisation and repetitive workflows. This work is experimental, with both useful outcomes and real limitations documented honestly.",
    aboutEyebrow: "Work experience",
    aboutTitle: "Australian mining projects",
    aboutBody: "I contributed to projects for Australian mining companies involving steel structures, warehouses and wash pads.",
    educationTitle: "Education",
    education: [
      ["UNDERGRADUATE", "Bachelor’s degree in Civil Engineering", "Outstanding Graduate"],
      ["POSTGRADUATE", "Master’s degree in Civil Engineering", "Outstanding Graduate"],
      ["DOCTORATE", "PhD in Civil Engineering · Curtin University", "Chancellor’s Commendation"],
    ],
    resumeEyebrow: "CAPABILITIES",
    resumeTitle: "A toolkit spanning engineering analysis and digital products.",
    skillGroups: [
      ["Engineering Analysis", ["Engineering Mechanics", "Finite Element Analysis", "Structural Dynamics", "Model Validation"]],
      ["Scientific Computing", ["MATLAB", "Python", "ODE & Dynamic Equations", "Numerical Simulation", "Data Visualisation"]],
      ["Software Development", ["React", "Next.js", "PostgreSQL", "API Integration", "Full-stack Product Development"]],
    ],
    resumeNote: "A full resume, publications and project index will be connected in the next version.",
    contactEyebrow: "LET’S CONNECT",
    contactTitle: "Open to opportunities across computational engineering, engineering software and digital engineering.",
    contactText:
      "If you are working on a problem that needs engineering understanding, numerical methods and software thinking, I would be glad to talk.",
    contactButton: "Contact details coming next",
    footer: "Built around mechanics, computation and software.",
  },
} as const;

export default function Portfolio({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const t = copy[locale];

  useEffect(() => {
    document.title = t.pageTitle;
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale, t.pageTitle]);

  return (
    <main id="home" lang={locale === "zh" ? "zh-CN" : "en"}>
      <header className="site-header">
        <div className="shell nav-row">
          <a className="brand" href="#home" aria-label={t.homeLabel}>
            <span className="brand-mark">{t.brandMark}</span>
            <span>{t.name}</span>
          </a>
          <nav aria-label={t.navLabel}>
            {t.nav.map(([label, href], index) => (
              <a className={index === 0 ? "active" : ""} href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="locale-switch" aria-label={t.languageLabel}>
            <button className={locale === "zh" ? "selected" : ""} onClick={() => setLocale("zh")}>
              {t.chineseOption}
            </button>
            <span>/</span>
            <button className={locale === "en" ? "selected" : ""} onClick={() => setLocale("en")}>
              {t.englishOption}
            </button>
          </div>
        </div>
      </header>

      <section className="hero shell" aria-labelledby="hero-heading">
        <div className="hero-glow" aria-hidden="true" />
        <p className="identity"><strong>{t.name}</strong> · {t.degree}</p>
        <h1 id="hero-heading">
          <span>{t.headline}</span>
          <span className="compact-headline">{t.compactHeadline}</span>
        </h1>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">{t.viewWork}<span>↘</span></a>
          <a className="button button-secondary" href="#about">{t.readStory}<span>→</span></a>
        </div>
      </section>

      <section className="section shell" id="work" aria-labelledby="work-heading">
        <h2 className="work-heading" id="work-heading">{t.workTitle}</h2>
        <div className="project-grid">
          {t.projects.map((project) => (
            <article className={`project-card ${project.kind}`} key={project.visual}>
              <div className="project-visual" aria-hidden="true">
                <div className="visual-grid" />
                {(project.visual === "field" || project.visual === "wave") && <EngineeringVisual kind={project.visual} />}
                {project.visual === "management" && <><div className="map-ring ring-a"/><div className="map-ring ring-b"/><div className="map-pin pin-a"/><div className="map-pin pin-b"/></>}
                {project.visual === "inspection" && <InspectionSketch />}
              </div>
              <div className="project-body">
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-footer">
                  <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a className="case-link" href={project.href + (locale === "en" ? "?lang=en" : "")}>{project.action} →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell explore-section" aria-labelledby="explore-heading">
        <div className="explore-card">
          <div className="signal" aria-hidden="true"><span/><span/><span/></div>
          <div className="explore-copy">
            <p className="eyebrow ai-text">{t.exploreEyebrow}</p>
            <h2 id="explore-heading">{t.exploreTitle}</h2>
            <p>{t.exploreText}</p>
          </div>
          <div className="experiment-label"><span/>{t.experimentLabel}</div>
        </div>
      </section>

      <section className="section shell" id="about" aria-labelledby="about-heading">
        <div className="about-grid">
          <div className="about-copy">
            <p className="eyebrow code-text">{t.aboutEyebrow}</p>
            <h2 id="about-heading">{t.aboutTitle}</h2>
            <p>{t.aboutBody}</p>
          </div>
          <div>
            <h3 className="education-title">{t.educationTitle}</h3>
            <ol className="journey-list">
              {t.education.map(([label, title, description], index) => (
                <li key={label}>
                  <span className="journey-number">0{index + 1}</span>
                  <div><small>{label}</small><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section shell" id="resume" aria-labelledby="resume-heading">
        <div className="resume-panel">
          <div className="resume-top">
            <div><p className="eyebrow mech-text">{t.resumeEyebrow}</p><h2 id="resume-heading">{t.resumeTitle}</h2></div>
            <span className="resume-code">{t.resumeLabel} / 2026</span>
          </div>
          <div className="skill-grid">
            {t.skillGroups.map(([group, skills], index) => (
              <div className={`skill-group skill-${index + 1}`} key={group as string}>
                <h3>{group}</h3>
                <ul>{(skills as readonly string[]).map(skill => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="resume-note">{t.resumeNote}</p>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="shell contact-inner">
          <p className="eyebrow ai-text">{t.contactEyebrow}</p>
          <h2 id="contact-heading">{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <button className="button button-primary" disabled>{t.contactButton}</button>
        </div>
      </section>

      <footer>
        <div className="shell footer-row">
          <div><strong>{t.name}</strong><span>{t.footer}</span></div>
          <span>© 2026 · {t.location}</span>
        </div>
      </footer>
    </main>
  );
}
