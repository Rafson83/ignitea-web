import type { Locale } from "@/lib/i18n";
import { LOCALE_META } from "@/lib/i18n";
import {
  SITE_BRAND,
  SITE_EMAIL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  getAbsoluteUrl,
  getLocalizedPath,
} from "@/lib/seo";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function buildOrganizationJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: SITE_BRAND,
    url: SITE_URL,
    logo: getAbsoluteUrl("/icon.svg"),
    image: getAbsoluteUrl(`/${locale}/opengraph-image`),
    description,
    email: SITE_EMAIL,
    areaServed: ["PL", "DE", "ES", "EU"],
    availableLanguage: ["Polish", "English", "German", "Spanish"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: SITE_EMAIL,
        contactType: "sales",
        availableLanguage: ["pl", "en", "de", "es"],
      },
    ],
    ...(SOCIAL_PROFILES.length > 0 ? { sameAs: SOCIAL_PROFILES } : {}),
  };
}

export function buildWebSiteJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: getAbsoluteUrl(getLocalizedPath(locale)),
    description,
    inLanguage: LOCALE_META[locale].htmlLang,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildBlogPostingJsonLd(params: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  image: string;
  publishedAt: string;
  author: string;
  categoryLabel: string;
  readTimeMinutes: number;
}) {
  const url = getAbsoluteUrl(getLocalizedPath(params.locale, `/blog/${params.slug}`));
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: params.title,
    description: params.description,
    image: [getAbsoluteUrl(params.image)],
    datePublished: params.publishedAt,
    dateModified: params.publishedAt,
    inLanguage: LOCALE_META[params.locale].htmlLang,
    articleSection: params.categoryLabel,
    timeRequired: `PT${params.readTimeMinutes}M`,
    author: {
      "@type": params.author === "Rafał Wielgus" ? "Person" : "Organization",
      name: params.author,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function buildCaseStudyJsonLd(params: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  image: string;
  year: string;
  client: string;
  stack: string[];
}) {
  const url = getAbsoluteUrl(getLocalizedPath(params.locale, `/portfolio/${params.slug}`));
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: params.title,
    description: params.description,
    url,
    image: getAbsoluteUrl(params.image),
    dateCreated: `${params.year}-01-01`,
    inLanguage: LOCALE_META[params.locale].htmlLang,
    keywords: params.stack.join(", "),
    creator: {
      "@id": `${SITE_URL}/#organization`,
    },
    about: {
      "@type": "Organization",
      name: params.client,
    },
  };
}
