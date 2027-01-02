import type { MetadataRoute } from "next";
import { absoluteUrl, languageAlternates } from "../config/site";
import { DOC_SLUGS } from "../content/docs/slugs";
import { localeHref } from "../i18n/config";

export const dynamic = "force-static";

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/download/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pos-packages/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/simulation/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/license/buy/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/request-demo/", priority: 0.6, changeFrequency: "monthly" },
  { path: "/signup/", priority: 0.5, changeFrequency: "monthly" },
  { path: "/docs/", priority: 0.8, changeFrequency: "weekly" },
  ...DOC_SLUGS.map((slug) => ({ path: `/docs/${slug}/`, priority: 0.7, changeFrequency: "monthly" as const })),
];

function absoluteLanguages(path: string) {
  const languages = languageAlternates(path);
  if (!languages) return undefined;
  return Object.fromEntries(Object.entries(languages).map(([lang, href]) => [lang, absoluteUrl(href)]));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap(({ path, priority, changeFrequency }) => {
    const languages = absoluteLanguages(path);
    const entry = (href: string) => ({
      url: absoluteUrl(href),
      lastModified,
      changeFrequency,
      priority,
      ...(languages && { alternates: { languages } }),
    });
    // Khmer pages are listed only once they exist (see localizedPaths).
    return languages ? [entry(path), entry(localeHref("km", path))] : [entry(path)];
  });
}
