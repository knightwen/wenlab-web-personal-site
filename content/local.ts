import { copy } from "./copy";
import { sectionIds, type Locale, type Presentation, type Project } from "./types";

const projectKeys = [
  { id: "finite-elements", visual: "field" },
  { id: "structural-dynamics", visual: "wave" },
  { id: "project-search", visual: "map" },
  { id: "nujiang-bridge", visual: "wire" },
] as const;

const bridgeCase = {
  en: {
    title: "Nujiang Bridge",
    description: "Explore three structural models from the bridge’s construction sequence.",
    caseText: "Start with maximum cantilever to see the arch halves before closure. Switch to arch closure and then the completed bridge to compare the arch, columns and deck across the three stages.",
    names: ["Maximum cantilever", "Arch closure", "Completed bridge"],
  },
  zh: {
    title: "怒江大桥",
    description: "通过三份结构模型，查看大桥从最大悬臂到成桥的过程。",
    caseText: "先观察合龙前从两岸伸出的拱肋，再切换到合龙和成桥阶段，对比主拱圈、拱上立柱与桥面系的空间关系。",
    names: ["最大悬臂", "拱肋合龙", "成桥"],
  },
};

const stageFiles = ["max-cantilever", "arch-closure", "completed"];

export function localProjects(locale: Locale): Project[] {
  const projects: Project[] = copy[locale].projects.map((card, index) => {
    const project = { ...card, ...projectKeys[index] };
    if (project.id === "project-search") return project;
    if (project.id !== "nujiang-bridge") {
      const dynamics = project.id === "structural-dynamics";
      return { ...project, action: locale === "zh" ? "查看案例" : "View case study",
        caseText: locale === "zh"
          ? dynamics ? "选取描述结构运动的自由度，以质量、阻尼和刚度矩阵建立运动方程。给定初始条件和外部激励后，计算位移和速度时程。\n\n保持质量与激励不变，分别调整刚度和阻尼，对比振动周期和衰减速度。" : "桥梁模型按施工阶段组织。比较合龙前后的拱肋时，需要同时核对临时支承和扣索的设置。工业钢结构模型则重点呈现梁柱、支撑与料斗的连接。"
          : dynamics ? "Choose degrees of freedom and assemble the mass, damping and stiffness matrices. Solve for displacement and velocity histories under the specified initial conditions and excitation.\n\nVary stiffness and damping separately while holding mass and excitation constant. Compare the resulting periods and decay rates." : "The bridge models follow the construction sequence. Comparing the arch before and after closure requires checking the temporary supports and stays at each stage. The industrial models focus on the connections between beams, columns, braces and hopper plates.",
      };
    }

    const bridge = bridgeCase[locale];
    return {
      ...project,
      title: bridge.title,
      description: bridge.description,
      caseText: bridge.caseText,
      action: locale === "zh" ? "查看案例" : "View case study",
      models: stageFiles.map((file, stage) => ({
        src: `/models/nujiang-bridge-${file}.glb`,
        cover: `/models/nujiang-bridge-${file}.webp`,
        name: bridge.names[stage],
      })),
    };
  });
  const zh = locale === "zh";
  projects.push({
    id: "industrial-steelwork",
    kind: "mech",
    visual: "wire",
    visualLabel: "INDUSTRIAL STEELWORK",
    type: zh ? "工业结构" : "Industrial structures",
    title: zh ? "钢框架与物料输送设备" : "Steel frames and bulk handling",
    description: zh ? "从支承框架到料斗和转运溜槽，查看三组工业结构模型。" :
      "Explore the supporting frame, hopper plates and transfer chute in three industrial models.",
    tags: ["Steel", "3D"],
    caseText: zh ? "从整体框架入手，观察各层梁柱与支撑的布置。切换到料斗组合结构后，可以沿壁板与加劲肋查看下部的支承位置。" :
      "Start with the frame to compare the bracing across bays. In the hopper assembly, follow the plates and stiffeners down to the supporting steelwork.",
    models: [
      { src: "/models/steel-frame-structure.glb", name: zh ? "钢框架" : "Steel frame" },
      { src: "/models/steel-frame-and-hopper.glb", name: zh ? "框架与料斗" : "Frame and hopper" },
      { src: "/models/transfer-chute.glb", name: zh ? "转运溜槽" : "Transfer chute",
        note: zh ? "沿物料流向观察溜槽截面和转折处的板件。" : "Follow the section changes and plate layout through the bend." },
    ],
  });
  for (const [id, title, description] of [
    ["inspection", zh ? "结构巡检与缺陷标注" : "Structural inspection", zh ? "从平面草图定位墙面缺陷。" : "Locate wall defects from a floor plan."],
    ["management", zh ? "工程项目工作流" : "Engineering workflows", zh ? "项目检索、周度台账及现场报告。" : "Project search, weekly tracking and site reports."],
  ]) {
    projects.push({ id, title, description, type: zh ? "工程软件" : "Engineering software",
      visual: id === "inspection" ? "wire" : "map", tags: ["Software"], caseText: description });
  }
  return projects;
}

export const personalLinks = { resumeUrl: "/Wen-Zhou-CV.pdf", contactUrl: "mailto:zw963222744@gmail.com" };

export function localPresentation(locale: Locale, profile?: string): Presentation | null {
  if (profile && !["careers", "full"].includes(profile)) return null;
  const projects = localProjects(locale);

  return {
    home: { ...copy[locale], ...personalLinks },
    projects: profile === "careers" ? projects.filter(({ id }) => ["nujiang-bridge", "industrial-steelwork", "project-search"].includes(id)) : projects,
    sections: sectionIds.filter((section) => profile !== "careers" || section !== "exploration"),
    title: profile === "careers" ? (locale === "zh" ? "求职作品集" : "Career portfolio") : undefined,
  };
}
