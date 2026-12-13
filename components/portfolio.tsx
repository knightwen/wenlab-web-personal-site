import { Fragment } from "react";
import { detailPath, landingPath, type Locale, type Presentation } from "@/content/types";
import { SiteHeader } from "./site-header";
import { About, Contact, Explore, Hero, Resume, Work } from "./home-sections";

export function Portfolio({ locale, profile, data }: { locale: Locale; profile?: string; data: Presentation }) {
  const { home, sections, projects } = data;
  const path = landingPath(locale, profile);
  const links = home.nav.filter(([, href]) => href === "#home" || sections.some((section) => href === "#" + section));
  const alternate = locale === "en" ? "zh" : "en";
  const alternatePath = landingPath(alternate, profile);

  const modules = {
    hero: <Hero t={home} sections={sections} />,
    work: <Work t={home} projects={projects} locale={locale} profile={profile} />,
    exploration: <Explore t={home} />,
    about: <About t={home} locale={locale} />,
    resume: <Resume t={home} locale={locale} />,
    contact: <Contact t={home} />,
  };

  return (
    <>
      <SiteHeader locale={locale} homeHref={path} languageHref={alternatePath} links={links} />
      <main id="home">
        {!sections.includes("hero") && <h1 className="sr-only">{data.title ?? "Wen Zhou"}</h1>}
        {sections.map((id) => <Fragment key={id}>{modules[id]}</Fragment>)}
      </main>
      <footer>
        <div className="shell footer-row">
          <div><strong>Wen Zhou</strong><span>{home.footer}</span></div>
          <span>© 2026 · Perth, Western Australia</span>
        </div>
      </footer>
    </>
  );
}

export function caseLinks(locale: Locale, slug: string, profile?: string) {
  return {
    backHref: landingPath(locale, profile) + "#work",
    languageHref: detailPath(locale === "en" ? "zh" : "en", slug, profile),
  };
}
