import type { Locale } from "../i18n";
import type { Dictionary } from "./types";
import { pl } from "./pl";
import { en } from "./en";
import { de } from "./de";
import { es } from "./es";

const dictionaries: Record<Locale, Dictionary> = {
  pl,
  en,
  de,
  es,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.pl;
}

export type { Dictionary };
