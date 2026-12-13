export default function ReportPreview({ english }: { english: boolean }) {
  const label = (zh: string, en: string) => (english ? en : zh);

  return (
    <div className="workflow-preview report-preview">
      <header>
        <strong>{label("构件检查记录", "Element inspection sheet")}</strong>
        <small>02 / 04</small>
      </header>
      <div className="inspection-body">
        <div>
          <div className="plate-detail" aria-hidden="true">
            <i />
            <b />
          </div>
          <small>{label("图 02 · 连接板示意", "Fig. 02 · Plate detail")}</small>
        </div>
        <dl>
          <dt>{label("现场观察", "Observation")}</dt>
          <dd>{label("连接板边缘局部涂层脱落。", "Local coating loss along the plate edge.")}</dd>
          <dt>{label("处理建议", "Recommendation")}</dt>
          <dd>
            {label(
              "复核涂层损伤范围，记录修补位置。",
              "Confirm the extent of coating loss and record the repair location.",
            )}
          </dd>
        </dl>
      </div>
    </div>
  );
}
