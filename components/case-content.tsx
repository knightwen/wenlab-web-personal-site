import Image from "next/image";
import { Visit } from "./Visit";
import { Screenshot } from "./Screenshot";
import { urls } from "@/content/catalog";
import ModelGallery from "./ModelGallery";
import { midasModels, spaceGassModels } from "@/content/models";
import { detailPath, type Locale, type ModelStage } from "@/content/types";

export function CaseContent({
  slug,
  locale,
  profile,
  models,
}: {
  slug: string;
  locale: Locale;
  profile?: string;
  models?: ModelStage[];
}) {
  const en = locale === "en";
  const gallery = (group: string) =>
    models
      ?.filter((m) => m.group === group)
      .map((m) => [m.src, m.name, m.name, m.note ?? "", m.note ?? ""] as const);
  return (
    <>
      {slug === "finite-elements" && (
        <>
          <section
            className="model-section"
            id="midas-civil"
            aria-labelledby="midas-title"
          >
            <h2 id="midas-title">
              {en ? "Bridge structures" : "桥梁结构"} <small>MIDAS Civil</small>
            </h2>
            <ModelGallery
              english={en}
              models={gallery("bridge") ?? midasModels}
              cameraOrbit="12deg 78deg 64%"
            />
          </section>
          <section className="model-section" aria-labelledby="spacegass-title">
            <h2 id="spacegass-title">
              {en ? "Industrial steel structures" : "工业钢结构"}{" "}
              <small>SPACE GASS</small>
            </h2>
            <ModelGallery
              english={en}
              models={gallery("steel") ?? spaceGassModels}
            />
          </section>
        </>
      )}
      {slug === "computation" && (
        <section className="product">
          <Screenshot
            asset={en ? "wenlab-en" : "wenlab"}
            alt={
              en
                ? "Wen Lab engineering tools directory"
                : "Wen Lab 结构计算工具目录"
            }
            en={en}
          />
          <div>
            <h2>Wen Lab</h2>
            <p>
              {en
                ? "The directory groups tools by discipline, from loads and steelwork to concrete and foundations. Each calculation provides a place to enter parameters, review results and check the method used."
                : "平台按专业整理荷载与作用、钢结构、混凝土结构及基础设计等计算工具。在工作台中输入参数、查看结果，并核对所用的计算方法与依据。"}
            </p>
            <Visit href={urls.wenlab}>
              {en ? "Browse the directory" : "浏览工具目录"}
            </Visit>
            <small>
              {en
                ? "The directory is public. Calculators require sign-in."
                : "目录可公开浏览，使用计算工具需登录。"}
            </small>
          </div>
        </section>
      )}
      {(slug === "structural-dynamics" || slug === "ai") && (
        <div className="case-tool">
          <div className="case-copy">
            {slug === "structural-dynamics" ? (
              <>
                <h2>{en ? "System formulation" : "构建动力系统"}</h2>
                <p>
                  {en
                    ? "Select the degrees of freedom needed to describe the motion and represent their interactions with mass, damping and stiffness matrices."
                    : "选取能描述结构运动的自由度，以质量、阻尼和刚度矩阵表示各自由度之间的关系。"}
                </p>
                <h2>{en ? "Solve and compare" : "求解与比较"}</h2>
                <p>
                  {en
                    ? "For a given excitation and initial state, compare displacement and velocity histories as stiffness or damping changes."
                    : "给定初始条件与外部激励，计算位移和速度时程。对比不同刚度或阻尼下的响应，观察振动周期和衰减的变化。"}
                </p>
              </>
            ) : (
              <>
                <h2>{en ? "AI-assisted development" : "AI 辅助开发"}</h2>
                <p>
                  {en
                    ? "I use AI to explore implementation options for engineering interfaces. My focus is how to check that the software handles units, input limits and results as intended."
                    : "我尝试借助 AI 将工程需求转化为界面和程序逻辑，关注如何逐项核对输入范围、单位换算和计算结果。"}
                </p>
                <h2>{en ? "Finding project records" : "工程资料检索"}</h2>
                <p>
                  {en
                    ? "I am exploring whether a natural-language request can lead an engineer to relevant records while keeping each summary traceable to its source."
                    : "我在探索能否用自然语言查找相关项目，同时让摘要中的关键信息可以追溯到原始记录，方便工程师复核。"}
                </p>
                <a
                  className="inline-link"
                  href={detailPath(locale, "management", profile)}
                >
                  {en ? "See the project search demo" : "了解项目检索演示"} →
                </a>
              </>
            )}
          </div>
          <figure>
            <Image
              src={
                slug === "ai"
                  ? "/portfolio/network.webp"
                  : "/portfolio/modes.webp"
              }
              alt=""
              width={1100}
              height={520}
              unoptimized
            />
            <figcaption>
              {en ? "Concept illustration" : "概念示意图"}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
