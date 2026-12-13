import { projectId } from "@/sanity/env";
import { Studio } from "@/sanity/studio";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!projectId) {
    return <main><h1>Portfolio Studio</h1><p>Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET to connect Sanity.</p></main>;
  }
  return <Studio />;
}
