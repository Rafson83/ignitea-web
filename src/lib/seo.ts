import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from "@/lib/i18n";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ignitea.pl"
).replace(/\/+$/, "");

export const SITE_NAME = "Ignitea";
export const SITE_BRAND = "Ignitea.pl";
export const SITE_EMAIL = "kontakt@ignitea.pl";

export const OG_LOCALE_MAP: Record<Locale, string> = {
  pl: "pl_PL",
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
};

/**
 * Optional social profiles for Schema.org Organization `sameAs`.
 * Populate with production URLs once active.
 */
export const SOCIAL_PROFILES: string[] = [];

export function normalizeSubPath(subPath = ""): string {
  if (!subPath || subPath === "/") return "";
  return subPath.startsWith("/") ? subPath : `/${subPath}`;
}

export function getLocalizedPath(locale: Locale, subPath = ""): string {
  return `/${locale}${normalizeSubPath(subPath)}`;
}

export function getAbsoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildLanguageAlternates(subPath = ""): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[LOCALE_META[loc].htmlLang] = getAbsoluteUrl(getLocalizedPath(loc, subPath));
  }
  languages["x-default"] = getAbsoluteUrl(getLocalizedPath(DEFAULT_LOCALE, subPath));
  return languages;
}

export function buildAlternates(locale: Locale, subPath = ""): Metadata["alternates"] {
  return {
    canonical: getAbsoluteUrl(getLocalizedPath(locale, subPath)),
    languages: buildLanguageAlternates(subPath),
  };
}

export function getVerificationMetadata(): Metadata["verification"] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim();

  if (!google && !bing) return undefined;

  return {
    ...(google ? { google } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {}),
  };
}

interface BuildPageMetadataOptions {
  locale: Locale;
  title: string;
  description: string;
  subPath?: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  keywords?: string[];
}

export function buildPageMetadata({
  locale,
  title,
  description,
  subPath = "",
  type = "website",
  image,
  imageAlt,
  publishedTime,
  modifiedTime,
  authors,
  keywords,
}: BuildPageMetadataOptions): Metadata {
  const url = getAbsoluteUrl(getLocalizedPath(locale, subPath));
  const ogImageUrl = image
    ? getAbsoluteUrl(image)
    : getAbsoluteUrl(`/${locale}/opengraph-image`);
  const alternateLocales = LOCALES.filter((loc) => loc !== locale).map(
    (loc) => OG_LOCALE_MAP[loc]
  );

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: buildAlternates(locale, subPath),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE_MAP[locale],
      alternateLocale: alternateLocales,
      type,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime: modifiedTime || publishedTime,
            authors,
          }
        : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt || title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
