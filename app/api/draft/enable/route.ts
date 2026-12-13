import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { previewClient } from "@/sanity/client";

export async function GET(request: Request) {
  if (!previewClient) return new Response("Draft preview is unavailable.", { status: 503 });
  return defineEnableDraftMode({ client: previewClient }).GET(request);
}
