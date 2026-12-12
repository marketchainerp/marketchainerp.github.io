import type { Locale } from "../config";
import en from "./en";
import km from "./km";

/** Shape of every locale's copy, defined by the English dictionary. */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, km };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Looks up a translation keyed by English text, falling back to the English. */
export function translateText(map: Record<string, string>, english: string): string {
  return map[english] ?? english;
}
