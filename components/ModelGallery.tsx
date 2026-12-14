"use client";

import { createElement, useEffect, useState } from "react";

type Model = readonly [src: string, zh: string, en: string, noteZh: string, noteEn: string];

export default function ModelGallery({
  english,
  models,
  cameraOrbit = "35deg 67deg auto",
}: {
  english: boolean;
  models: readonly Model[];
  cameraOrbit?: string;
}) {
  const [status, setStatus] = useState<Record<string, "loaded" | "error">>({});
  const [failed, setFailed] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    import("@google/model-viewer").catch(() => setFailed(true));
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const overflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [expanded]);
  return (
    <div className="model-gallery">
      {models.map(([src, zh, en, noteZh, noteEn]) => (
        <figure key={src}>
          {failed || status[src] === "error" ? (
            <p>{english ? "Viewer could not load." : "查看器加载失败。"}</p>
          ) : (
            <div className={`model-stage${expanded === src ? " model-stage-expanded" : ""}`}>
              {!status[src] && <div className="helmet-loading" role="status" aria-label={english ? "Loading model" : "正在加载模型"}>
                <svg width="52" height="42" viewBox="-38 -35 76 46" fill="#E5354B" aria-hidden="true">
                  <path d="M-24 0Q-24-18-7-23L-6-26Q-6-28-3-28H4Q7-28 7-25V-23Q24-19 24 0Z"/>
                  <rect x="-34" y="-4" width="62" height="8" rx="4"/>
                </svg>
              </div>}
              {createElement("model-viewer", {
                ref: (el: HTMLElement | null) => {
                  if (!el) return;
                  const loaded = () => setStatus(prev => ({...prev, [src]: "loaded"}));
                  const error = () => setStatus(prev => ({...prev, [src]: "error"}));
                  if ("loaded" in el && el.loaded && !status[src]) loaded();
                  el.addEventListener("load", loaded);
                  el.addEventListener("error", error);
                  return () => {
                    el.removeEventListener("load", loaded);
                    el.removeEventListener("error", error);
                  };
                },
                src,
                alt: english ? en : zh,
                "camera-controls": true,
                "touch-action": expanded === src ? "none" : "pan-y",
                "camera-orbit": cameraOrbit,
                "interaction-prompt": "none",
                loading: "lazy",
                exposure: "1.1",
              })}
              <button
                type="button"
                className="model-expand"
                aria-expanded={expanded === src}
                aria-label={
                  expanded === src
                    ? english
                      ? "Exit fullscreen"
                      : "退出全屏"
                    : english
                      ? "Fullscreen"
                      : "全屏"
                }
                onClick={() => setExpanded(expanded === src ? null : src)}
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d={
                      expanded === src
                        ? "M4 9h5V4 M15 4v5h5 M20 15h-5v5 M9 20v-5H4"
                        : "M9 4H4v5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"
                    }
                  />
                </svg>
              </button>
            </div>
          )}
          <figcaption>
            <strong>{english ? en : zh}</strong>
            <span>{english ? noteEn : noteZh}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
