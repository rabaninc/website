import type { MetadataRoute } from "next";

import { ORIGIN } from "@/utils/markdown";

import { PAGES } from "./md/pages";

// The public pages, for search engines and the assistants that read their
// indexes: the list the agent view keeps (app/md/pages.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path }) => ({ url: path === "/" ? ORIGIN : `${ORIGIN}${path}` }));
}
