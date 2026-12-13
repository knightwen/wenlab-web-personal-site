import "server-only";
import { cache } from "react";
import { draftMode } from "next/headers";
import { client, previewClient } from "@/sanity/client";
import { resolvePresentation, resolveProject, siteQuery, type SiteData } from "./resolve";
import type { Locale } from "./types";

const readSite = cache(async (): Promise<SiteData | null> => {
  if (!client) return null;
  if (previewClient && (await draftMode()).isEnabled) {
    return previewClient.fetch<SiteData>(siteQuery, {}, { cache: "no-store" });
  }
  return client.fetch<SiteData>(siteQuery, {}, { perspective: "published", next: { revalidate: 60 } });
});

export const readPresentation = cache(async (locale: Locale, slug?: string) =>
  resolvePresentation(await readSite(), locale, slug));

export const readProject = cache(async (locale: Locale, slug: string) =>
  resolveProject(await readSite(), locale, slug));
