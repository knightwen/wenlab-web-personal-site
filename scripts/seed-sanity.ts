import { localHome } from "../content/local";
const copy = { en: localHome("en"), zh: localHome("zh") };
import { createClient } from "@sanity/client";
import { localProjects, localPresentation } from "../content/local";
import { apiVersion, dataset, projectId } from "../sanity/env";

const token = process.env.SANITY_SEED_TOKEN;
const dryRun = process.argv.includes("--dry-run");
if (!dryRun && (!projectId || !token)) {
  throw new Error(
    "Set NEXT_PUBLIC_SANITY_PROJECT_ID and a temporary SANITY_SEED_TOKEN to seed Sanity.",
  );
}

const enProjects = localProjects("en");
const zhProjects = localProjects("zh");
const bilingual = (en?: string, zh?: string) =>
  en && zh ? { en, zh } : undefined;
const reference = (id: string) => ({ _type: "reference", _ref: id });
const documents: (import("@sanity/client").SanityDocumentStub & {
  _id: string;
})[] = [];

for (const en of enProjects) {
  const zh = zhProjects.find(({ id }) => id === en.id);
  if (!zh) throw new Error(`Missing translation for ${en.id}`);
  documents.push({
    _id: `project-${en.id}`,
    _type: "portfolioProject",
    slug: { _type: "slug", current: en.id },
    title: bilingual(en.title, zh.title),
    category: bilingual(en.type, zh.type),
    description: bilingual(en.description, zh.description),
    action: bilingual(en.action, zh.action),
    caseText: bilingual(en.caseText, zh.caseText),
    externalUrl: en.href,
    tags: en.tags,
    visual: en.visual,
    models: en.models?.map((stage, index) => ({
      _type: "stage",
      _key: "stage-" + index,
      name: bilingual(stage.name, zh.models?.[index]?.name),
      note: bilingual(stage.note, zh.models?.[index]?.note),
      group: stage.group,
      localModel: stage.src,
      localCover: stage.cover,
    })),
  });
}

for (const slug of ["full", "careers"]) {
  const profile = localPresentation("en", slug);
  if (!profile) throw new Error(`Missing bundled profile ${slug}`);
  documents.push({
    _id: `profile-${slug}`,
    _type: "displayProfile",
    slug: { _type: "slug", current: slug },
    title:
      slug === "careers"
        ? bilingual("Career portfolio", "求职作品集")
        : bilingual("Full portfolio", "完整作品集"),
    projects: profile.projects.map(({ id }) => ({
      ...reference(`project-${id}`),
      _key: id,
    })),
    sections: profile.sections.map((section) => ({
      _key: section,
      _type: "homepageSection",
      section,
      hidden: false,
    })),
  });
}
function entries(field: "journey" | "education") {
  return copy.en[field].map(([label, title, description], index) => {
    const [datesZh, titleZh, descriptionZh] = copy.zh[field][index];
    return {
      _key: field + index,
      _type: "object",
      label,
      datesZh,
      title: bilingual(title, titleZh),
      description: bilingual(description, descriptionZh),
    };
  });
}
documents.push({
  _id: "portfolioSettings",
  ...Object.fromEntries(
    (
      [
        "headline",
        "intro",
        "workTitle",
        "aboutTitle",
        "resumeTitle",
        "contactTitle",
      ] as const
    ).map((key) => [key, bilingual(copy.en[key], copy.zh[key])]),
  ),
  standards: bilingual(copy.en.standards, copy.zh.standards),
  journey: entries("journey"),
  education: entries("education"),
  _type: "portfolioSettings",
  label: "Homepage",
  defaultProfile: reference("profile-full"),
});

if (dryRun) {
  console.log(JSON.stringify(documents));
} else {
  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
  });
  const transaction = client.transaction();
  for (const document of documents) transaction.createIfNotExists(document);
  await transaction.commit();
  console.log("Portfolio documents are ready. Existing IDs were preserved.");
}
