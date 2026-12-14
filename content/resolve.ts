import {
  localHome,
  localPresentation,
  localProjects,
  personalLinks,
  previousProjects,
} from "./local";
import {
  isSlug,
  sectionIds,
  visuals,
  type HomeCopy,
  type Locale,
  type Presentation,
  type Project,
  type SectionId,
} from "./types";

type Bilingual = Record<Locale, string>;
type DocumentProject = {
  _id: string;
  slug: string;
  title: Bilingual;
  category: Bilingual;
  description: Bilingual;
  caseText?: Bilingual;
  action?: Bilingual;
  externalUrl?: string;
  tags?: string[];
  visual?: Project["visual"];
  cover?: string;
  models?: {
    group?: string;
    src?: string;
    cover?: string;
    name: Bilingual;
    note?: Bilingual;
  }[];
};
type DocumentProfile = {
  headline?: Bilingual;
  intro?: Bilingual;
  resumeNote?: Bilingual;
  resumeUrl?: string;
  _id: string;
  slug: string;
  title: Bilingual;
  projects?: string[];
  sections?: { section: SectionId; hidden?: boolean }[];
};

const editableFields = [
  "standards",
  "headline",
  "intro",
  "workTitle",
  "workIntro",
  "exploreTitle",
  "exploreText",
  "aboutTitle",
  "resumeTitle",
  "resumeNote",
  "contactTitle",
  "contactText",
  "contactButton",
] as const;
type CvEntry = {
  label: string;
  datesZh?: string;
  title: Bilingual;
  description: Bilingual;
};
type Settings = Partial<Record<(typeof editableFields)[number], Bilingual>> & {
  defaultProfile?: string;
  aboutParagraphs?: Bilingual;
  resumeUrl?: string;
  contactUrl?: string;
  papers?: HomeCopy["papers"];
  journey?: CvEntry[];
  education?: CvEntry[];
};
export type SiteData = {
  settings: Settings | null;
  profiles: DocumentProfile[];
  projects: DocumentProject[];
};

export const siteQuery = `{
  "settings": *[_type == "portfolioSettings" && _id == "portfolioSettings"][0] {
    ..., "defaultProfile": defaultProfile->_id, "resumeUrl": resume.asset->url
  },
  "profiles": *[_type == "displayProfile"] {
    _id, "slug": slug.current, title, "projects": projects[]->_id, sections,
    headline, intro, resumeNote, "resumeUrl": resume.asset->url
  },
  "projects": *[_type == "portfolioProject"] {
    _id, "slug": slug.current, title, category, description, action, caseText, externalUrl, tags, visual,
    "cover": cover.asset->url,
    models[] {group, name, note, "src": coalesce(model.asset->url, localModel), "cover": coalesce(cover.asset->url, localCover)}
  }
}`;

function projectFromDocument(
  document: DocumentProject,
  locale: Locale,
): Project | null {
  if (
    !isSlug(document.slug ?? "") ||
    !document.title?.[locale] ||
    !document.description?.[locale]
  )
    return null;

  return {
    id: document.slug,
    title: document.title[locale],
    type: document.category?.[locale] ?? "",
    description: document.description[locale],
    visual:
      document.visual && visuals.includes(document.visual)
        ? document.visual
        : "plain",
    tags: document.tags ?? [],
    caseText: document.caseText?.[locale],
    action: document.action?.[locale],
    href: document.externalUrl,
    cover: document.cover,
    models: document.models?.flatMap((stage) =>
      stage.src && stage.name?.[locale]
        ? [
            {
              group: stage.group,
              src: stage.src,
              name: stage.name[locale],
              note: stage.note?.[locale],
              cover: stage.cover,
            },
          ]
        : [],
    ),
  };
}

function homepage(locale: Locale, settings: Settings | null): HomeCopy {
  const home: HomeCopy = localHome(locale);
  if (!settings) return home;
  for (const field of editableFields)
    home[field] = settings[field]?.[locale] ?? home[field];
  home.papers = settings.papers;
  home.resumeUrl = settings.resumeUrl ?? personalLinks.resumeUrl;
  home.contactUrl = settings.contactUrl ?? personalLinks.contactUrl;
  home.aboutBody =
    settings.aboutParagraphs?.[locale]?.split(/\n\s*\n/) ?? home.aboutBody;
  for (const field of ["journey", "education"] as const) {
    home[field] =
      settings[field]?.flatMap(({ label, datesZh, title, description }) =>
        title?.[locale]
          ? [
              [
                locale === "zh" && datesZh ? datesZh : label,
                title[locale],
                description?.[locale] ?? "",
              ],
            ]
          : [],
      ) ?? home[field];
  }
  return home;
}

export function resolvePresentation(
  site: SiteData | null,
  locale: Locale,
  slug?: string,
): Presentation | null {
  if (
    !site ||
    (!site.settings && !site.profiles.length && !site.projects.length)
  )
    return localPresentation(locale, slug);
  const profile = slug
    ? site.profiles.find((profile) => profile.slug === slug)
    : (site.profiles.find(
        (profile) => profile._id === site.settings?.defaultProfile,
      ) ?? site.profiles.find((profile) => profile.slug === "full"));

  if (slug && !profile) return null;
  const byId = new Map(site.projects.map((project) => [project._id, project]));
  const selected = profile
    ? (profile.projects ?? []).flatMap((id) => byId.get(id) ?? [])
    : site.projects;
  const sections = profile?.sections
    ?.filter(({ hidden }) => !hidden)
    .map(({ section }) => section)
    .filter((section) => sectionIds.includes(section)) ?? [...sectionIds];
  const home = homepage(locale, site.settings);
  home.headline = profile?.headline?.[locale] ?? home.headline;
  home.intro = profile?.intro?.[locale] ?? home.intro;
  home.resumeUrl = profile?.resumeUrl ?? home.resumeUrl;
  home.resumeNote =
    profile?.resumeNote?.[locale] ??
    site.settings?.resumeNote?.[locale] ??
    (home.resumeUrl ? "" : home.resumeNote);
  return {
    home,
    projects: selected.flatMap(
      (document) => projectFromDocument(document, locale) ?? [],
    ),
    sections: [...new Set(sections)],
    title: slug ? profile?.title?.[locale] : undefined,
  };
}

export function resolveProject(
  site: SiteData | null,
  locale: Locale,
  slug: string,
): Project | null {
  if (
    !site ||
    (!site.settings && !site.profiles.length && !site.projects.length)
  ) {
    return (
      [...localProjects(locale), ...previousProjects(locale)].find(
        (item) => item.id === slug,
      ) ?? null
    );
  }
  const project = site.projects.find((item) => item.slug === slug);
  return project ? projectFromDocument(project, locale) : null;
}
