import type { Metadata } from "next";
import { type Locale } from "./types";

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = `/${locale}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: "/en" + path, "zh-CN": "/zh" + path, "x-default": "/en" + path } },
    openGraph: {
      title, description, url, type: "website", locale: locale === "zh" ? "zh_CN" : "en_AU",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
