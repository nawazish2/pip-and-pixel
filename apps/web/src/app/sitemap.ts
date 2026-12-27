import type { MetadataRoute } from "next";
import { registry } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "icons",
    "studio",
    "motion",
    "interactions",
    "docs",
    "mcp",
    "design",
    ...registry.icons.map(({ id }) => "icons/" + id),
  ];
  return routes.map((route) => ({
    url: "https://pip-and-pixel.vercel.app/" + route,
  }));
}
