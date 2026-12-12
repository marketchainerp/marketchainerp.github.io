import type { MetadataRoute } from "next";
import { absoluteUrl } from "../config/site";

export const dynamic = "force-static";

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/download/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/license/buy/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/request-demo/", priority: 0.6, changeFrequency: "monthly" },
  { path: "/signup/", priority: 0.5, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(({ path, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));
}
