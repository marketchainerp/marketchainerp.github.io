import type { ReactNode } from "react";

/** Fills {name} placeholders: fmt("{count} days", { count: 5 }) -> "5 days". */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * Renders text where **double asterisks** mark emphasis, so translators can
 * move the emphasised words to wherever their language puts them.
 */
export function Rich({ text, strongClassName = "font-semibold text-navy-950" }: { text: string; strongClassName?: string }) {
  const parts = text.split("**");
  const nodes: ReactNode[] = parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className={strongClassName}>
        {part}
      </span>
    ) : (
      part
    ),
  );
  return <>{nodes}</>;
}
