import { AlertTriangle, KeyRound, Lightbulb, MousePointerClick } from "lucide-react";
import type { DocBlock } from "../../content/docs/types";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { Rich } from "../../i18n/format";
import DocImage from "./DocImage";

const text = "text-[15.5px] leading-relaxed text-ink-700";

/** One section's content blocks. */
export default function DocBlocks({ blocks, locale }: { blocks: DocBlock[]; locale: Locale }) {
  const t = getDictionary(locale).docs;
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return <p key={index} className={`mt-4 ${text}`}><Rich text={block.text} /></p>;
          case "steps":
            return (
              <ol key={index} className="mt-4 space-y-3">
                {block.items.map((item, step) => (
                  <li key={step} className={`flex gap-3 ${text}`}>
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-[13px] font-semibold text-teal-500" aria-hidden="true">
                      {step + 1}
                    </span>
                    <span><Rich text={item} /></span>
                  </li>
                ))}
              </ol>
            );
          case "list":
            return (
              <ul key={index} className={`mt-4 list-disc space-y-2 pl-5 marker:text-teal-500 ${text}`}>
                {block.items.map((item, position) => <li key={position}><Rich text={item} /></li>)}
              </ul>
            );
          case "path":
            return (
              <p key={index} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-surface-line bg-surface-soft px-3 py-1.5 text-[14px] text-navy-950">
                <MousePointerClick className="h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                <span className="sr-only">{t.where}: </span>
                <span className="font-semibold" lang="en">{block.text}</span>
              </p>
            );
          case "image":
            return <DocImage key={index} id={block.id} alt={block.alt} capture={block.capture} locale={locale} />;
          case "tip":
          case "warning": {
            const warning = block.type === "warning";
            const Icon = warning ? AlertTriangle : Lightbulb;
            return (
              <div
                key={index}
                className={`mt-5 flex gap-3 rounded-xl border p-4 text-[14.5px] leading-relaxed ${
                  warning ? "border-signal-warning/40 bg-signal-warningSoft text-ink-900" : "border-teal-300/50 bg-teal-100/60 text-ink-900"
                }`}
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${warning ? "text-signal-warning" : "text-teal-500"}`} aria-hidden="true" />
                <p><span className="font-semibold">{warning ? t.warning : t.tip}: </span><Rich text={block.text} /></p>
              </div>
            );
          }
          case "plan":
            return (
              <p key={index} className="mt-5 flex gap-3 rounded-xl border border-surface-line bg-surface-soft p-4 text-[14.5px] leading-relaxed text-ink-700">
                <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
                <span><span className="font-semibold">{t.plan}: </span><Rich text={block.text} /></span>
              </p>
            );
          case "table":
            return (
              <div key={index} className="mt-5 overflow-x-auto rounded-xl border border-surface-line">
                <table className="w-full min-w-[480px] border-collapse text-left text-[14px]">
                  <thead className="bg-surface-soft text-ink-700">
                    <tr>{block.head.map((cell) => <th key={cell} scope="col" className="px-4 py-2.5 font-semibold">{cell}</th>)}</tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-t border-surface-line">
                        {row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-2.5 text-ink-700">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
