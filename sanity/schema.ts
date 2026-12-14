import { defineArrayMember, defineField, defineType } from "sanity";
import { isSlug, sectionIds, visuals } from "../content/types";

const translations = [
  defineField({ name: "en", title: "English", type: "string", validation: (r) => r.required() }),
  defineField({ name: "zh", title: "中文", type: "string", validation: (r) => r.required() }),
];
const localized = defineType({ name: "bilingual", title: "Bilingual text", type: "object", fields: translations });
const localizedText = defineType({
  name: "bilingualText", title: "Bilingual paragraphs", type: "object",
  fields: translations.map((field) => defineField({
    name: field.name, title: field.title, type: "text", validation: (r) => r.required(),
  })),
});

const localFields = [
  ["standards", "Australian standards and checks", "bilingualText"],
  ["headline", "Homepage headline", "bilingual"],
  ["intro", "Introduction", "bilingualText"],
  ["workTitle", "Projects heading", "bilingual"],
  ["workIntro", "Projects introduction", "bilingualText"],
  ["exploreTitle", "Exploration heading", "bilingual"],
  ["exploreText", "Exploration description", "bilingualText"],
  ["aboutTitle", "About heading", "bilingual"],
  ["aboutParagraphs", "About paragraphs", "bilingualText"],
  ["resumeTitle", "Résumé heading", "bilingual"],
  ["resumeNote", "Résumé notes", "bilingualText"],
  ["contactTitle", "Contact heading", "bilingual"],
  ["contactText", "Contact description", "bilingualText"],
  ["contactButton", "Contact link label", "bilingual"],
] as const;

const site = defineType({
  name: "portfolioSettings", title: "Homepage Settings", type: "document",
  fields: [
    defineField({ name: "label", title: "Label", type: "string", initialValue: "Homepage", validation: (r) => r.required() }),
    defineField({
      name: "defaultProfile", title: "Default homepage display", type: "reference", to: [{ type: "displayProfile" }],
      description: "Select the profile shown at /en and /zh. Other profiles keep their own URLs.",
    }),
    ...localFields.map(([name, title, type]) => defineField({ name, title, type })),
    defineField({
      name: "papers", title: "Selected publications", type: "array",
      of: [defineArrayMember({ type: "object", name: "paper", fields: [
        defineField({name: "title", type: "string", validation: r => r.required()}),
        defineField({name: "journal", type: "string", validation: r => r.required()}),
        defineField({name: "url", type: "url", validation: r => r.required().uri({scheme:["https"]})}),
      ] })],
    }),
    ...(["journey", "education"] as const).map((name) => defineField({
      name, title: name === "journey" ? "Experience timeline" : "Education", type: "array",
      of: [defineArrayMember({ type: "object", fields: [
        defineField({ name: "label", title: "Dates (English)", type: "string", validation: (r) => r.required() }),
        defineField({ name: "datesZh", title: "Dates (中文)", type: "string" }),
        defineField({ name: "title", type: "bilingual", validation: (r) => r.required() }),
        defineField({ name: "description", type: "bilingualText" }),
      ], preview: { select: { title: "title.en", subtitle: "label" } } })],
    })),
    defineField({ name: "resume", title: "Public résumé PDF", type: "file", options: { accept: "application/pdf" } }),
    defineField({
      name: "contactUrl", title: "Public contact link", type: "url",
      validation: (r) => r.uri({ scheme: ["https", "mailto"] }),
    }),
  ],
  preview: { select: { title: "label" } },
});

const profile = defineType({
  name: "displayProfile", title: "Display Profile", type: "document",
  fields: [
    defineField({ name: "title", type: "bilingual", validation: (r) => r.required() }),
    defineField({
      name: "slug", title: "Share URL slug", type: "slug", options: { source: "title.en" },
      validation: (r) => r.required().custom((slug) => slug && (!isSlug(slug.current ?? "") || slug.current === "projects") ? "Use a lowercase slug other than projects." : true),
    }),
    defineField({
      name: "headline", title: "Headline for this audience", type: "bilingual",
    }),
    defineField({ name: "intro", title: "Introduction for this audience", type: "bilingualText" }),
    defineField({ name: "resume", title: "Résumé for this audience", type: "file", options: { accept: "application/pdf" } }),
    defineField({ name: "resumeNote", title: "Résumé description", type: "bilingualText" }),
    defineField({
      name: "projects", title: "Project cards (drag to reorder)", type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "portfolioProject" }] })],
      validation: (r) => r.required().unique(),
    }),
    defineField({
      name: "sections", title: "Homepage sections (drag to reorder)", type: "array",
      initialValue: sectionIds.map((section) => ({ _type: "homepageSection", section })),
      of: [defineArrayMember({
        name: "homepageSection", type: "object",
        fields: [
          defineField({ name: "section", type: "string", options: { list: [...sectionIds] }, validation: (r) => r.required() }),
          defineField({ name: "hidden", type: "boolean", initialValue: false }),
        ],
        preview: { select: { title: "section", hidden: "hidden" }, prepare: ({ title, hidden }) => ({ title, subtitle: hidden ? "Hidden" : "Visible" }) },
      })],
      validation: (r) => r.required().custom((items) => {
        const sections = (items as { section?: string }[] | undefined)?.map((item) => item.section) ?? [];
        return new Set(sections).size === sections.length || "Each section may appear once.";
      }),
    }),
  ],
  preview: { select: { title: "title.en", subtitle: "slug.current" } },
});

const project = defineType({
  name: "portfolioProject", title: "Project", type: "document",
  fields: [
    defineField({ name: "title", type: "bilingual", validation: (r) => r.required() }),
    defineField({
      name: "slug", type: "slug", options: { source: "title.en" },
      validation: (r) => r.required().custom((slug) => slug && !isSlug(slug.current ?? "") ? "Use lowercase words separated by hyphens." : true),
    }),
    defineField({ name: "category", type: "bilingual", validation: (r) => r.required() }),
    defineField({ name: "description", type: "bilingualText", validation: (r) => r.required() }),
    defineField({ name: "caseText", title: "Case study paragraphs", type: "bilingualText" }),
    defineField({ name: "tags", type: "array", of: [defineArrayMember({ type: "string" })], validation: (r) => r.unique() }),
    defineField({ name: "action", title: "Card link or status label", type: "bilingual" }),
    defineField({ name: "visual", title: "Card illustration", type: "string", options: { list: [...visuals] }, initialValue: "plain" }),
    defineField({ name: "cover", type: "image" }),
    defineField({
      name: "externalUrl", title: "External project URL", type: "url",
      validation: (r) => r.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "models", title: "3D model stages", type: "array",
      of: [defineArrayMember({ name: "stage", type: "object", fields: [
        defineField({ name: "name", type: "bilingual", validation: (r) => r.required() }),
        defineField({ name: "group", title: "FEA gallery", type: "string", options: { list: ["bridge", "steel"] } }),
        defineField({ name: "note", type: "bilingualText" }),
        defineField({ name: "cover", type: "image" }),
        defineField({
          name: "localCover", title: "Bundled poster path", type: "string",
          hidden: ({ value }) => !value,
          validation: (r) => r.regex(/^\/models\/[a-z0-9-]+\.webp$/),
        }),
        defineField({ name: "model", title: "Public GLB file", type: "file", options: { accept: ".glb" } }),
        defineField({
          name: "localModel", title: "Bundled model path", type: "string",
          description: "For website assets already in /public/models. Upload a file above for new models.",
          validation: (r) => r.regex(/^\/models\/[a-z0-9-]+\.glb$/),
        }),
      ], preview: { select: { title: "name.en" } } })],
    }),
  ],
  preview: { select: { title: "title.en", subtitle: "category.en", media: "cover" } },
});

export const schemaTypes = [localized, localizedText, site, profile, project];
