import { notFound } from "next/navigation";
import { readPresentation } from "@/content/read";
import { pageMetadata } from "@/content/metadata";
import { isLocale, isSlug } from "@/content/types";
import { Portfolio } from "./portfolio";

function validate(locale: string, profile?: string) {
  if (!isLocale(locale) || (profile && !isSlug(profile))) notFound();
  return locale;
}

export async function landingMetadata(language: string, profile?: string) {
  const locale = validate(language, profile);
  const data = await readPresentation(locale, profile);
  if (!data) notFound();
  const title = data.title ?? (locale === "zh" ? "周文 · 计算土木工程师" : "Wen Zhou — Computational Civil Engineer");
  return pageMetadata(locale, profile ? "/" + profile : "", title, data.home.intro);
}

export async function LandingPage({ language, profile }: { language: string; profile?: string }) {
  const locale = validate(language, profile);
  const data = await readPresentation(locale, profile);
  if (!data) notFound();
  return <Portfolio locale={locale} profile={profile} data={data} />;
}
