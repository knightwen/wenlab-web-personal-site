"use client";

import { defineConfig } from "sanity";
import { defineLocations, presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { detailPath, isSlug, landingPath, locales } from "../content/types";
import { dataset, projectId } from "./env";
import { schemaTypes } from "./schema";

export const studioConfig = projectId ? defineConfig({
  name: "portfolio",
  title: "Wen Zhou · Portfolio",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) => S.list().title("Portfolio").items([
        S.listItem().title("Homepage Settings").child(
          S.document().schemaType("portfolioSettings").documentId("portfolioSettings"),
        ),
        S.documentTypeListItem("displayProfile"),
        S.documentTypeListItem("portfolioProject"),
      ]),
    }),
    presentationTool({
      previewUrl: {
        initial: "/en",
        previewMode: { enable: "/api/draft/enable", disable: "/api/draft/disable" },
      },
      resolve: {
        locations: {
          portfolioSettings: defineLocations({
            locations: locales.map((locale) => ({ title: locale.toUpperCase(), href: landingPath(locale) })),
          }),
          displayProfile: defineLocations({
            select: { slug: "slug.current" },
            resolve: (doc) => {
              const slug = doc?.slug;
              return {
                locations: typeof slug === "string" && isSlug(slug)
                  ? locales.map((locale) => ({ title: locale.toUpperCase(), href: landingPath(locale, slug) }))
                  : [],
              };
            },
          }),
          portfolioProject: defineLocations({
            select: { slug: "slug.current", externalUrl: "externalUrl", caseText: "caseText.en", models: "models" },
            resolve: (doc) => {
              const slug = doc?.slug;
              const hasCase = !doc?.externalUrl && (doc?.caseText || doc?.models?.length);
              return {
                locations: hasCase && typeof slug === "string" && isSlug(slug)
                  ? locales.map((locale) => ({ title: locale.toUpperCase(), href: detailPath(locale, slug) }))
                  : [],
              };
            },
          }),
        },
      },
    }),
  ],
  schema: { types: schemaTypes },
}) : undefined;
