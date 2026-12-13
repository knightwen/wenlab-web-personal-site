type Props = { kind: "case-search" | "case-week" | "case-report"; english: boolean };

export default function WorkflowPreview({ kind, english }: Props) {
  const label = (zh: string, en: string) => english ? en : zh;

  if (kind === "case-search") {
    const term = label("栈桥", "Access bridge");
    return (
      <div className="workflow-preview archive-preview">
        <header><strong>{label("工程档案库", "Project archive")}</strong><small>2019–2024</small></header>
        <div className="query-preview"><i aria-hidden="true" />{term}</div>
        <div className="result-count">{label("全文匹配 · 2 条记录", "Full-text matches · 2 records")}</div>
        <ul>{[
          ["2024", label("蓝砾湾", "Bluegrit Bay"), label("结构评估", "Structural assessment")],
          ["2019", label("雾杉港", "Mistfir Harbour"), label("改造方案", "Refurbishment study")],
        ].map(([year, site, scope]) => (
          <li key={year}><time>{year}</time><div><strong>{site} · <mark>{term}</mark></strong><small>{scope}</small></div></li>
        ))}</ul>
      </div>
    );
  }

  if (kind === "case-week") {
    return (
      <div className="workflow-preview register-preview">
        <header><strong>{label("在办项目台账", "Active project register")}</strong><small>{label("第 18 周", "Week 18")}</small></header>
        <table>
          <thead><tr>{[
            label("项目 / 阶段", "Project / phase"), label("负责人", "Lead"),
            label("状态", "Status"), label("已开票¹", "Billed¹"),
          ].map(item => <th key={item} scope="col">{item}</th>)}</tr></thead>
          <tbody>{[
            [label("星砂库房", "Starsand Depot"), label("详细设计", "Detail design"), label("林工", "A. Lin"), label("进行中", "Active"), "8,400"],
            [label("银叶平台", "Silverleaf Deck"), label("方案设计", "Concept"), label("陈工", "J. Chen"), label("待复核", "In review"), "3,200"],
          ].map(([name, phase, lead, status, billed]) => (
            <tr key={name}><th scope="row">{name}<small>{phase}</small></th><td>{lead}</td><td><span>{status}</span></td><td>{billed}</td></tr>
          ))}</tbody>
        </table>
        <small className="ledger-note">{label("¹ 澳元 · 本周财务导入后的累计金额", "¹ AUD · Cumulative after this week’s import")}</small>
      </div>
    );
  }

  return (
    <div className="workflow-preview report-preview">
      <header><strong>{label("构件检查记录", "Element inspection sheet")}</strong><small>02 / 04</small></header>
      <div className="inspection-body">
        <div>
          <div className="plate-detail" aria-hidden="true"><i /><b /></div>
          <small>{label("图 02 · 连接板示意", "Fig. 02 · Plate detail")}</small>
        </div>
        <dl>
          <dt>{label("现场观察", "Observation")}</dt><dd>{label("连接板边缘局部涂层脱落。", "Local coating loss along the plate edge.")}</dd>
          <dt>{label("处理建议", "Recommendation")}</dt><dd>{label("复核涂层损伤范围，记录修补位置。", "Confirm the extent of coating loss and record the repair location.")}</dd>
        </dl>
      </div>
    </div>
  );
}
