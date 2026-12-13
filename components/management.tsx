import ReportPreview from "./WorkflowPreview";
import { Visit } from "./Visit";
import { Screenshot } from "./Screenshot";
import { urls } from "@/content/catalog";

export const intro = [
  "我为工程咨询团队开发软件，把项目检索、每周台账更新和现场检查报告编制中的重复步骤交给程序处理。以下演示均使用虚构数据。",
  "I develop software for engineering teams to find past projects, maintain a weekly register and prepare inspection reports. All examples use fictional data.",
];
const products = [
  {
    id: "finder",
    name: "Project Finder",
    title: ["工程项目检索", "Project search"],
    alt: [
      "西澳项目地图与检索结果",
      "Map of project search results in Western Australia",
    ],
    text: [
      "历年工程资料分散在不同的表格中。我将 Excel 和 CSV 记录汇集到同一检索界面，支持按关键词筛选、在地图上定位场址，并导出匹配的清单。",
      "I brought records from multiple Excel and CSV files into one searchable archive. Engineers can filter by keyword, locate sites on a map and export matching records.",
    ],
  },
  {
    id: "ledger",
    name: "Project Ledger",
    title: ["项目台账管理", "Project management"],
    alt: ["项目进度与预算使用情况", "Project status and budget utilisation"],
    text: [
      "每周更新财务数据时，团队还要保留上周的分工和备注。我按项目编号与阶段匹配财务报表和台账，让负责人可以预览变动、核对费用和开票进度。",
      "I designed the register to match finance exports by project number and phase. Managers can review weekly changes to costs and billings while retaining assignments and notes.",
    ],
  },
] as const;
export default function Management({ english }: { english: boolean }) {
  const en = english,
    l = en ? 1 : 0;
  return (
    <>
      {products.map((p) => (
        <section className="product" key={p.id}>
          <Screenshot asset={p.id} en={en} alt={p.alt[l]} />
          <div>
            <h2>
              {p.name}
              <small>{p.title[l]}</small>
            </h2>
            <p>{p.text[l]}</p>
            <Visit href={urls[p.id]}>{en ? "Open demo" : "在线演示"}</Visit>
          </div>
        </section>
      ))}
      <section className="product">
        <ReportPreview english={en} />
        <div>
          <h2>{en ? "Inspection reports" : "现场检查报告编制"}</h2>
          <p>
            {en
              ? "I built a local workspace to organise photos, observations and recommendations by structural element. It assembles an editable Word report and numbers the images automatically."
              : "我按受检构件整理照片、现场观察和处置建议，再通过 Word 模板生成可编辑的报告，自动完成照片编号和图文排版。"}
          </p>
          <small>
            {en
              ? "Internal tool · Illustrative example"
              : "内部工具 · 界面示意"}
          </small>
        </div>
      </section>
    </>
  );
}
