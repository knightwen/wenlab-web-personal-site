import { notFound } from "next/navigation";
import Inspection from "@/components/inspection";
import Management from "@/components/management";
import { CaseContent } from "@/components/case-content";
import { ModelViewer } from "@/components/model-viewer";
import { detailPath, landingPath } from "@/content/types";
import { pageMetadata } from "@/content/metadata";
import { readPresentation, readProject } from "@/content/read";
import { isLocale, isSlug } from "@/content/types";

async function getCase({ locale, slug }: { locale: string; slug: string }) {
  if (!isLocale(locale) || !isSlug(slug)) notFound();
  const item = await readProject(locale, slug);
  if (!item || item.href || (!item.caseText && !item.models?.length)) notFound();
  return { locale, item };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, item } = await getCase(await params);
  return pageMetadata(locale, `/projects/${item.id}`, item.title + " — Wen Zhou", item.description);
}

export default async function Page({ params, searchParams }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, item } = await getCase(await params);
  const { view } = await searchParams;
  const candidate = typeof view === "string" && isSlug(view) ? view : undefined;
  const profile = candidate && await readPresentation(locale, candidate) ? candidate : undefined;
  const backHref = landingPath(locale,profile) + "#work";
  const languageHref = detailPath(locale === "en" ? "zh" : "en", item.id, profile);
  const back = locale === "zh" ? "返回项目" : "Back to projects";

  return (
    <>
      <main className="shell case-page">
        <header className="case-nav"><a href={backHref}>← {back}</a><a href={languageHref}>{locale === "en" ? "中文" : "English"}</a></header>
        <h1>{item.title}</h1>
        <p className="case-intro">{item.caseText || item.description}</p>
        <CaseContent slug={item.id} locale={locale} profile={profile} models={item.models} />
        {item.id !== "finite-elements" && item.models?.length ? <ModelViewer stages={item.models} locale={locale} cover={item.cover} /> : null}
        {item.id === "inspection" && <Inspection english={locale === "en"} />}
        {item.id === "management" && <Management english={locale === "en"} />}
      </main>
    </>
  );
}
