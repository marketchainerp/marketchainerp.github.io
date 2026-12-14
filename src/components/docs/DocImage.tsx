import fs from "node:fs";
import path from "node:path";
import { ImageIcon } from "lucide-react";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

const IMAGE_DIR = "docs/images";
const EXTENSIONS = ["webp", "png", "jpg", "jpeg", "avif"];

/**
 * The screenshot's public path, if its file exists: public/docs/images/<id>.km.<ext> for a Khmer-only image,
 * otherwise <id>.<ext>. Checked at build time, so dropping a file into that folder replaces its placeholder.
 */
export function findDocImage(id: string, locale: Locale): string | null {
  const names = [...(locale === "km" ? EXTENSIONS.map((ext) => `${id}.km.${ext}`) : []), ...EXTENSIONS.map((ext) => `${id}.${ext}`)];
  const found = names.find((name) => fs.existsSync(path.join(process.cwd(), "public", IMAGE_DIR, name)));
  return found ? `/${IMAGE_DIR}/${found}` : null;
}

/** A guide screenshot, or a placeholder that says what to capture until the image is added. */
export default function DocImage({ id, alt, capture, locale }: { id: string; alt: string; capture: string; locale: Locale }) {
  const src = findDocImage(id, locale);
  if (src) {
    return (
      <figure className="my-6">
        {/* Static export: images are served as they are, so a plain img keeps their own size and format. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="w-full rounded-xl border border-surface-line shadow-card" />
        <figcaption className="mt-2 text-[13px] text-ink-500">{alt}</figcaption>
      </figure>
    );
  }
  const t = getDictionary(locale).docs;
  // The file name and capture note help whoever adds the screenshots; visitors only see "coming soon".
  const draft = process.env.NODE_ENV !== "production";
  return (
    <figure
      className="my-6 flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-surface-line bg-surface-soft p-6 text-center"
      role="img"
      aria-label={alt}
      data-doc-image={id}
    >
      <ImageIcon className="h-8 w-8 text-ink-300" aria-hidden="true" />
      <p className="text-[14px] font-semibold text-ink-700">{draft ? t.screenshotTodo : t.screenshotSoon}</p>
      <p className="max-w-[46ch] text-[13px] leading-relaxed text-ink-500">{alt}</p>
      {draft && (
        <p className="mt-1 max-w-[52ch] text-[12px] leading-relaxed text-ink-500">
          <code className="rounded bg-white px-1.5 py-0.5 text-[12px] text-navy-950">public/{IMAGE_DIR}/{id}.png</code>
          <br />
          {capture}
        </p>
      )}
    </figure>
  );
}
