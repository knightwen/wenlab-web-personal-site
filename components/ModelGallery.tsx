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
          {failed ? (
            <p>{english ? "Viewer could not load." : "查看器加载失败。"}</p>
          ) : (
            <div className={`model-stage${expanded === src ? " model-stage-expanded" : ""}`}>
              {createElement("model-viewer", {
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
