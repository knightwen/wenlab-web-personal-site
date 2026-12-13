import { InspectionSketch } from "./InspectionSketch";

const copy = {
  zh: {
    title: "结构巡检建模与缺陷标注",
    intro: "以平面草图建立结构模型，在墙面上记录裂缝走向，并将现场照片、观察备注与缺陷位置关联。",
    model: "从平面到墙面", modelText: "平面中的墙段和共享端点确定了墙体的连接关系。工程师可以在三维视图中选取构件，进入对应墙面的正投影视图，再按转折点描绘裂缝。",
    crossing: "跨墙缺陷记录", crossingText: "当裂缝延伸至相邻墙面时，系统在墙体交界处分段保存轨迹。各段沿用同一缺陷编号，共享照片和备注，复查时可从模型定位到完整记录。",
    label: "虚构巡检示例", record: "缺陷记录", walls: "关联墙面", observation: "观察记录",
    note: "斜向裂缝延伸至转角，随后沿相邻墙面向上延续。", back: "精选项目", language: "英文",
  },
  en: {
    title: "Structural Inspection Modelling and Defect Mapping",
    intro: "Build a structural model from a plan sketch, trace cracks on wall faces and link field photographs and observations to each defect location.",
    model: "From plan to wall face", modelText: "Wall segments meet at shared nodes in the plan. An inspector can select an element in the 3D view, open an orthographic view of its face and trace a crack through its turning points.",
    crossing: "One record across two walls", crossingText: "Where a crack crosses a corner, the application stores its trace in segments on the adjoining faces. Both segments share a defect ID, photographs and notes, so the full record can be retrieved from the model during a review.",
    label: "Fictional inspection example", record: "Defect record", walls: "Wall faces", observation: "Observation",
    note: "A diagonal crack reaches the corner and continues upward on the adjoining wall.", back: "Selected Projects", language: "Chinese",
  },
};

export default function Inspection({ english }: { english: boolean }) {
  const t = english ? copy.en : copy.zh;
  return (<>
      <figure className="inspection-example">
        <figcaption>{t.label}</figcaption>
        <InspectionSketch labelled />
        <div className="defect-record">
          <header>{t.record}<strong>C-07</strong></header>
          <dl><dt>{t.walls}</dt><dd>W-01 → W-02</dd><dt>{t.observation}</dt><dd>{t.note}</dd></dl>
        </div>
      </figure>
      <div className="case-tool">
        <section><h2>{t.model}</h2><p>{t.modelText}</p></section>
        <section><h2>{t.crossing}</h2><p>{t.crossingText}</p></section>
      </div>
  </>);
}
