import { MetadataRoute } from "next";
import { siteUrl } from "./lib/seo";

// Update a page's date when its content changes.
const pages = [
  { path: "/", lastModified: "2026-12-26" },
  { path: "/about", lastModified: "2026-12-26" },
  { path: "/portfolio", lastModified: "2026-12-26" },
  { path: "/salthouse-hotel", lastModified: "2026-12-26" },
  { path: "/the-paddocks", lastModified: "2026-12-26" },
  { path: "/ballycastle-homecare", lastModified: "2026-12-26" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({ url: `${siteUrl}${path}`, lastModified }));
}
