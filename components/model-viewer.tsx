"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useState, type ReactNode } from "react";
import type { Locale, ModelStage } from "@/content/types";

const ModelScene = dynamic(() => import("./model-scene"), { ssr: false });

class ViewerBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export function ModelViewer({ stages, locale, cover }: { stages: ModelStage[]; locale: Locale; cover?: string }) {
  const [selected, setSelected] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [revision, setRevision] = useState(0);
  const zh = locale === "zh";
  const stage = stages[selected];
  const poster = stage.cover ?? cover;
  async function retry() {
    const { clearModel } = await import("./model-scene");
    clearModel(stage.src);
    setRevision((old) => old + 1);
  }
  const fallback = (message: string, action?: () => void, label?: string) => (
    <div className="model-poster">
      {poster && <Image className="project-cover" src={poster} alt="" fill sizes="(max-width: 1120px) 100vw, 1120px" />}
      <div className="model-poster-content">
        <p role="status">{message}</p>
        {action && <button className="button button-primary" type="button" onClick={action}>{label}</button>}
      </div>
    </div>
  );

  return (
    <section className="model-viewer" aria-label={zh ? "交互式三维模型" : "Interactive 3D model"}>
      <div className="model-surface" aria-label={stage.name}>
        {enabled ? (
          <ViewerBoundary key={`${selected}:${revision}`}
            fallback={fallback(zh ? "无法加载三维模型。" : "The 3D model could not load.",
              retry, zh ? "重试" : "Try again")}>
            <ModelScene src={stage.src} label={stage.name} zh={zh} revision={revision} />
          </ViewerBoundary>
        ) : fallback(stage.name, () => setEnabled(true), zh ? "加载三维模型" : "Load 3D model")}
      </div>
      <div className="model-controls" aria-label={zh ? "模型阶段" : "Model stages"}>
        {stages.map((value, index) => (
          <button key={index} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{value.name}</button>
        ))}
        {enabled && <button type="button" onClick={() => setRevision((old) => old + 1)}>{zh ? "重置视角" : "Reset view"}</button>}
      </div>
      {stage.note && <p className="model-caption">{stage.note}</p>}
    </section>
  );
}
