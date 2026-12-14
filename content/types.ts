import type { copy } from "./copy";

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.some((locale) => locale === value);

export const sectionIds = ["hero", "credentials", "work", "resume", "about", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

type Widen<T> = T extends string ? string : T extends readonly unknown[]
  ? { [K in keyof T]: Widen<T[K]> } : T;

type LocalCopy = Omit<typeof copy.en, "projects" | "aboutBody" | "journey" | "education">;
export type HomeCopy = { -readonly [K in keyof LocalCopy]: Widen<LocalCopy[K]> } & {
  standards: string;
  aboutBody: readonly string[];
  education: readonly (readonly [string, string, string])[];
  papers?: { title: string; journal: string; url: string }[];
  journey: readonly (readonly [string, string, string])[];
  resumeUrl?: string;
  contactUrl?: string;
};

export const visuals = ["field", "wave", "map", "wire", "plain"] as const;
export type Project = {
  id: string;
  kind?: string;
  type: string;
  title: string;
  description: string;
  tags: readonly string[];
  visualLabel?: string;
  visual: (typeof visuals)[number];
  cover?: string;
  action?: string;
  href?: string;
  caseText?: string;
  models?: ModelStage[];
};

export type ModelStage = { group?: string; name: string; src: string; note?: string; cover?: string };

export type Presentation = {
  home: HomeCopy;
  projects: Project[];
  sections: SectionId[];
  title?: string;
};

export const isSlug = (value: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
export const landingPath = (locale: Locale, profile?: string) =>
  profile ? `/${locale}/${profile}` : `/${locale}`;
export const detailPath = (locale: Locale, slug: string, profile?: string) =>
  `/${locale}/projects/${slug}${profile ? `?view=${encodeURIComponent(profile)}` : ""}`;
