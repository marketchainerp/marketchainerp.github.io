import type { Locale } from "../../i18n/config";
import cafe from "./cafe";
import fashion from "./fashion";
import gettingStarted from "./getting-started";
import miniMart from "./mini-mart";
import phoneShop from "./phone-shop";
import { DOC_SLUGS } from "./slugs";
import type { DocGuide, DocGuideCopy } from "./types";

/** Every guide, in the order the docs home lists them. */
export const docGuides: DocGuide[] = [gettingStarted, cafe, phoneShop, fashion, miniMart];

export function getGuide(slug: string): DocGuide | undefined {
  return docGuides.find((guide) => guide.slug === slug);
}

export function guideCopy(guide: DocGuide, locale: Locale): DocGuideCopy {
  return guide[locale];
}

const imageIds = (copy: DocGuideCopy) =>
  copy.sections.flatMap((section) => section.blocks.flatMap((block) => (block.type === "image" ? [block.id] : [])));

/**
 * Fails the build when the guides and their routes disagree, or when a translation has different sections,
 * editions, plans or screenshots from the English, so a page is never published half translated.
 */
export function checkGuides(guides: DocGuide[] = docGuides): void {
  const problems: string[] = [];
  const slugs = guides.map((guide) => guide.slug);
  if (slugs.join() !== [...DOC_SLUGS].join()) problems.push(`DOC_SLUGS (${DOC_SLUGS.join()}) must list the guides in order (${slugs.join()}).`);
  const allImages = new Map<string, string>();
  for (const guide of guides) {
    const { en, km } = guide;
    const shape = (copy: DocGuideCopy) => copy.sections.map((section) => `${section.id}:${section.edition ?? ""}:${section.plan ?? ""}:${section.blocks.filter((block) => block.type === "plan").length}`).join(",");
    if (shape(en) !== shape(km)) problems.push(`${guide.slug}: Khmer sections differ from English.`);
    if (imageIds(en).join() !== imageIds(km).join()) problems.push(`${guide.slug}: Khmer screenshots differ from English.`);
    const ids = en.sections.map((section) => section.id);
    if (new Set(ids).size !== ids.length) problems.push(`${guide.slug}: section ids repeat.`);
    for (const id of imageIds(en)) {
      if (allImages.has(id)) problems.push(`Screenshot ${id} is used by ${allImages.get(id)} and ${guide.slug}; give each its own id.`);
      allImages.set(id, guide.slug);
    }
  }
  if (problems.length) throw new Error(`Docs content problems:\n- ${problems.join("\n- ")}`);
}
