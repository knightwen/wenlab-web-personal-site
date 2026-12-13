import "server-only";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: false }) : undefined;
export const previewClient = client && process.env.SANITY_API_READ_TOKEN
  ? client.withConfig({ token: process.env.SANITY_API_READ_TOKEN, perspective: "drafts" })
  : undefined;
