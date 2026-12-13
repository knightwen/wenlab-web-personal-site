import { notFound } from "next/navigation";
import Inspection from "@/components/inspection";
import Management from "@/components/management";
import { SiteHeader } from "@/components/site-header";
import { ModelViewer } from "@/components/model-viewer";
import { caseLinks } from "@/components/portfolio";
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
  const { backHref, languageHref } = caseLinks(locale, item.id, profile);
  const back = locale === "zh" ? "返回项目" : "Back to projects";

  return (
    <>
      <SiteHeader locale={locale} homeHref={backHref.split("#")[0]} languageHref={languageHref} links={[[back, backHref]]} />
      <main className="shell case-page">
        <a className="case-back" href={backHref}>← {back}</a>
        <header>
          <p className="eyebrow">{item.type}</p>
          <h1>{item.title}</h1>
          <p className="case-intro">{item.description}</p>
        </header>
        {item.models?.length ? <ModelViewer stages={item.models} locale={locale} cover={item.cover} /> : null}
        {item.caseText && item.caseText !== item.description && <div className="case-notes">{item.caseText.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>}
        {item.id === "inspection" && <Inspection english={locale === "en"} />}
        {item.id === "management" && <Management english={locale === "en"} />}
        {item.id === "finite-elements" && <div className="model-controls">
          {["nujiang-bridge", "industrial-steelwork"].map((id, i) => <a key={id} className="button button-secondary" href={`/${locale}/projects/${id}${profile ? "?view=" + profile : ""}`}>{(locale === "zh" ? ["怒江大桥", "工业钢结构"] : ["Nujiang Bridge", "Industrial steelwork"])[i]} →</a>)}
        </div>}
      </main>
    </>
  );
}
