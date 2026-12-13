"use client";

import { NextStudio } from "next-sanity/studio";
import { studioConfig } from "./config";

export function Studio() {
  return studioConfig ? <NextStudio config={studioConfig} /> : null;
}
