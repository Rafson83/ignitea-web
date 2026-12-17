export const LOCALES = ["pl", "en", "de", "es"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pl";

export const LOCALE_META: Record<
  Locale,
  { code: string; name: string; nativeName: string; currency: "PLN" | "EUR"; htmlLang: string }
> = {
  pl: {
    code: "PL",
    name: "Polish",
    nativeName: "Polski",
    currency: "PLN",
    htmlLang: "pl-PL",
  },
  en: {
    code: "EN",
    name: "English",
    nativeName: "English",
    currency: "EUR",
    htmlLang: "en-US",
  },
  de: {
    code: "DE",
    name: "German",
    nativeName: "Deutsch",
    currency: "EUR",
    htmlLang: "de-DE",
  },
  es: {
    code: "ES",
    name: "Spanish",
    nativeName: "Español",
    currency: "EUR",
    htmlLang: "es-ES",
  },
};

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function resolveLocale(value: string | undefined): Locale {
  if (value && isValidLocale(value)) {
    return value;
  }
  return DEFAULT_LOCALE;
}
