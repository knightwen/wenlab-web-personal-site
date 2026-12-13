import WorkflowPreview from "./WorkflowPreview";

const copy = {
  zh: {
    back: "精选项目", language: "英文", title: "工程项目工作流工具",
    intro: "三款工具分别处理工程团队日常使用的三类资料：历年项目档案、在办项目的周度台账，以及用于编制检查报告的现场照片与记录。",
    caption: "界面示意 · 数据均为虚构", tools: [
      ["case-search", "历史项目检索", "系统汇集历年 Excel 和 CSV 项目记录，提供统一的全文检索入口。工程师可按关键词查找相关工程、核对单项记录，并以 CSV 格式导出匹配清单。含地理坐标的项目支持地图定位，也可导出单项目 KML 文件，在 Google Earth 中查看场址。"],
      ["case-week", "每周项目管理", "系统以项目编号和阶段为匹配依据，将每周财务报表与在办项目台账对应。管理员预览导入结果后，更新合同金额、人工成本、费用及已开票金额。项目状态、负责人、制图人员和跟进备注由团队单独维护，财务更新时保留这些记录。"],
      ["case-report", "现场检查报告编制", "工程师按受检构件组织现场记录，在检查项中填写状况评级和处置优先级。每个子项可关联多张照片，并分别记录现场观察和处理建议。本地工作台按 Word 模板生成可编辑报告，统一照片编号，并将照片与对应的说明一起排版。"],
    ],
  },
  en: {
    back: "Selected Projects", language: "Chinese", title: "Engineering Project Workflow Tools",
    intro: "These tools support three recurring tasks in engineering practice: retrieving archived project records, reviewing active projects each week and preparing inspection reports from field observations and photographs.",
    caption: "Illustrative interface · Fictional data", tools: [
      ["case-search", "Historical project search", "The application consolidates historical Excel and CSV records into a searchable project archive. Engineers can search the full text, review individual records and export a matching set as CSV. For records with coordinates, they can locate the site on a map or export a project-specific KML file for use in Google Earth."],
      ["case-week", "Weekly project management", "The register matches each weekly financial report to active work by project number and phase. An administrator reviews the proposed updates before posting contract values, labour costs, expenses and amounts billed. The team maintains status, project manager and drafter assignments, and follow-up notes separately, so those records carry forward between financial imports."],
      ["case-report", "Field inspection reporting", "Engineers organise observations by structural element and assign a condition rating and priority to each inspection item. Each finding can include several photographs, a description and a recommendation. The local workbench generates an editable Word report from a template, numbering the photographs and laying them out alongside the corresponding findings."],
    ],
  },
} as const;

export default function Management({ english }: { english: boolean }) {
  const t = english ? copy.en : copy.zh;
  return (<>
      {t.tools.map(([illustration, title, body]) => (
        <section className="case-tool" key={title}>
          <div><h2>{title}</h2><p>{body}</p></div>
          <figure>
            <WorkflowPreview kind={illustration} english={english} />
            <figcaption>{t.caption}</figcaption>
          </figure>
        </section>
      ))}
  </>);
}
