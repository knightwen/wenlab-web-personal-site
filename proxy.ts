import { NextResponse, type NextRequest } from "next/server";
import { localeCookie } from "./content/locale-cookie";
import { isLocale } from "./content/types";

export function proxy(request: NextRequest) {
  const explicit = request.nextUrl.searchParams.get("lang") ?? "";
  const stored = request.cookies.get(localeCookie)?.value ?? "";
  const destination = request.nextUrl.clone();
  destination.pathname = "/" + (isLocale(explicit) ? explicit : isLocale(stored) ? stored : "en");
  if (request.nextUrl.pathname.startsWith("/projects/")) destination.pathname += request.nextUrl.pathname;
  destination.searchParams.delete("lang");
  const response = NextResponse.redirect(destination);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/", "/projects/:slug"] };
