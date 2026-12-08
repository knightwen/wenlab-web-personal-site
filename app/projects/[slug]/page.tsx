import ModelGallery from "../ModelGallery";
import { notFound } from "next/navigation";
import { EngineeringVisual } from "../EngineeringVisual";

const spaceGassModels = [
  ["/models/spacegass/steel-frame-and-hopper.glb", "钢框架与料斗组合结构", "Steel Frame and Hopper"],
  ["/models/spacegass/steel-frame-structure.glb", "钢框架结构", "Steel Frame Structure"],
  ["/models/spacegass/transfer-chute.glb", "转运溜槽", "Transfer Chute"],
] as const;

const midasModels = [
  ["/models/midas/nujiang-bridge-completed.glb", "怒江大桥 · 成桥", "Nujiang Bridge · Completed"],
  ["/models/midas/nujiang-bridge-max-cantilever.glb", "怒江大桥 · 最大悬臂阶段", "Nujiang Bridge · Maximum Cantilever Stage"],
] as const;

const cases = {
  "finite-elements": {
    visual: "field",
    zh: {
      title: "有限元建模",
      intro: "旋转、缩放或全屏查看桥梁与钢结构模型。",
      sections: [],
    },
    en: {
      title: "Finite Element Models",
      intro: "Rotate, zoom or expand the bridge and steel structure models to inspect their details.",
      sections: [],
    },
  },
  "structural-dynamics": {
    visual: "wave",
    zh: {
      title: "多自由度系统响应分析",
      intro: "建立运动方程，用 MATLAB 和 Python 求解结构动力响应。",
      sections: [
        ["构建动力系统", "选取能描述结构运动的自由度，以质量、阻尼和刚度矩阵表示各自由度之间的关系。"],
        ["求解与比较", "给定初始条件与外部激励，计算位移和速度时程。对比不同刚度或阻尼下的响应，观察振动周期和衰减的变化。"],
      ],
    },
    en: {
      title: "Multi-degree-of-freedom System Response",
      intro: "Formulating equations of motion and solving them in MATLAB and Python.",
      sections: [
        ["System formulation", "Choose the degrees of freedom that describe the motion and represent their interactions with mass, damping and stiffness matrices."],
        ["Solution and comparison", "Specify the initial conditions and forcing, then compute displacement and velocity histories. Compare the responses across stiffness and damping values to examine changes in period and decay."],
      ],
    },
  },
} as const;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};

async function getCase({ params, searchParams }: Props) {
  const { slug } = await params;
  if (slug !== "finite-elements" && slug !== "structural-dynamics") notFound();
  const english = (await searchParams).lang === "en";
  const item = cases[slug];
  return { slug, english, visual: item.visual, text: english ? item.en : item.zh };
}

export async function generateMetadata(props: Props) {
  const { text } = await getCase(props);
  return { title: text.title, description: text.intro };
}

export default async function EngineeringCase(props: Props) {
  const { text, english, slug, visual } = await getCase(props);
  return (
    <main className="case-page shell" lang={english ? "en" : "zh-CN"}>
      <header className="case-nav">
        <a href={english ? "/?lang=en#work" : "/#work"}>← {english ? "Selected Projects" : "精选项目"}</a>
        <a href={english ? `/projects/${slug}` : "?lang=en"}>{english ? "Chinese" : "英文"}</a>
      </header>
      <h1>{text.title}</h1>
      <p className="case-intro">{text.intro}</p>
      {slug === "finite-elements" ? <>
        <section className="model-section" id="midas-civil" aria-labelledby="midas-title">
          <h2 id="midas-title">{english ? "MIDAS Civil Bridge Models" : "MIDAS Civil 桥梁模型"}</h2>
          <ModelGallery english={english} models={midasModels} cameraOrbit="12deg 78deg 64%" />
        </section>
        <section className="model-section" aria-labelledby="spacegass-title">
          <h2 id="spacegass-title">{english ? "SPACE GASS Steel Structure Models" : "SPACE GASS 钢结构模型"}</h2>
          <ModelGallery english={english} models={spaceGassModels} />
        </section>
      </> : <div className="case-tool">
        <div>{text.sections.map(([title, body]) => (
          <section key={title}><h2>{title}</h2><p>{body}</p></section>
        ))}</div>
        <figure>
          <div className="project-visual" aria-hidden="true"><div className="visual-grid" /><EngineeringVisual kind={visual} /></div>
          <figcaption>{english ? "Concept illustration" : "分析示意图"}</figcaption>
        </figure>
      </div>}
    </main>
  );
}
