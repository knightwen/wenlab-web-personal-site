import { Visit } from "./Visit";
import { Screenshot } from "./Screenshot";
import { urls } from "@/content/catalog";
import { InspectionSketch } from "./InspectionSketch";

export const copy = {
  zh: {
    intro:
      "以平面草图建立结构模型，在墙面上记录裂缝走向，并将现场照片、观察备注与缺陷位置关联。",
    model: "从平面到墙面",
    modelText:
      "平面中的墙段和共享端点确定了墙体的连接关系。工程师可以在三维视图中选取构件，进入对应墙面的正投影视图，再按转折点描绘裂缝。",
    crossing: "跨墙缺陷记录",
    crossingText:
      "当裂缝延伸至相邻墙面时，系统在墙体交界处分段保存轨迹。各段沿用同一缺陷编号，共享照片和备注，复查时可从模型定位到完整记录。",
    label: "虚构巡检示例",
    record: "缺陷记录",
    walls: "关联墙面",
    observation: "观察记录",
    note: "斜向裂缝延伸至转角，随后沿相邻墙面向上延续。",
  },
  en: {
    intro:
      "Build a structural model from a plan sketch, trace cracks on wall faces and link field photographs and observations to each defect location.",
    model: "From plan to wall face",
    modelText:
      "Wall segments meet at shared nodes in the plan. An inspector can select an element in the 3D view, open an orthographic view of its face and trace a crack through its turning points.",
    crossing: "One record across two walls",
    crossingText:
      "Where a crack crosses a corner, the application stores its trace in segments on the adjoining faces. Both segments share a defect ID, photographs and notes, so the full record can be retrieved from the model during a review.",
    label: "Fictional inspection example",
    record: "Defect record",
    walls: "Wall faces",
    observation: "Observation",
    note: "A diagonal crack reaches the corner and continues upward on the adjoining wall.",
  },
};

export default function Inspection({ english }: { english: boolean }) {
  const t = english ? copy.en : copy.zh;
  return (
    <>
      <section className="product">
        <Screenshot
          asset="workflow-surfaces"
          en={english}
          alt={
            english ? "Fieldnotes 3D workspace" : "Fieldnotes 三维巡检工作台"
          }
        />
        <div>
          <h2>Fieldnotes</h2>
          <p>
            {english
              ? "I built Fieldnotes so an inspector can trace a defect back to its location in a structure, even after leaving the site."
              : "为方便工程师离开现场后仍能找到每处缺陷，我开发了 Fieldnotes，将草图、三维模型和缺陷记录放在同一个工作空间。"}
          </p>
          <Visit href={urls.fieldnotes}>
            {english ? "Open application" : "打开应用"}
          </Visit>
        </div>
      </section>
      <section className="product">
        <Screenshot
          asset="structure-plan"
          en={english}
          alt={english ? "Fieldnotes plan view" : "Fieldnotes 平面草图"}
        />
        <div>
          <h2>{t.model}</h2>
          <p>{t.modelText}</p>
        </div>
      </section>
      <figure className="inspection-example">
        <figcaption>{t.label}</figcaption>
        <InspectionSketch labelled />
        <div className="defect-record">
          <header>
            {t.record}
            <strong>C-07</strong>
          </header>
          <dl>
            <dt>{t.walls}</dt>
            <dd>W-01 → W-02</dd>
            <dt>{t.observation}</dt>
            <dd>{t.note}</dd>
          </dl>
        </div>
      </figure>
      <section className="case-copy">
        <h2>{t.crossing}</h2>
        <p>{t.crossingText}</p>
      </section>
    </>
  );
}
