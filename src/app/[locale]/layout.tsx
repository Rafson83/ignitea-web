import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { LOCALES, isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import {
  SITE_NAME,
  SITE_URL,
  buildPageMetadata,
  getVerificationMetadata,
} from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd, buildOrganizationJsonLd } from "@/components/JsonLd";
import { UnderConstruction } from "@/components/UnderConstruction";
import { IS_UNDER_CONSTRUCTION } from "@/lib/site-config";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#EA580C",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  if (IS_UNDER_CONSTRUCTION) {
    const titles: Record<Locale, string> = {
      pl: "Ignitea.pl — Strona w budowie",
      en: "Ignitea.pl — Under Construction",
      de: "Ignitea.pl — Seite im Aufbau",
      es: "Ignitea.pl — Sitio en construcción",
    };
    return {
      metadataBase: new URL(SITE_URL),
      title: titles[locale],
      description: titles[locale],
      robots: {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      },
    };
  }

  const pageMeta = buildPageMetadata({
    locale,
    title: dict.meta.title,
    description: dict.meta.description,
    subPath: "",
  });

  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    verification: getVerificationMetadata(),
    ...pageMeta,
  };
}

const SKIP_TO_CONTENT_LABELS: Record<Locale, string> = {
  pl: "Przejdź do treści",
  en: "Skip to content",
  de: "Zum Inhalt springen",
  es: "Ir al contenido",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    <html
      lang={typedLocale}
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-[#111827] antialiased">
        {IS_UNDER_CONSTRUCTION ? (
          <UnderConstruction locale={typedLocale} />
        ) : (
          <>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#111827] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
            >
              {SKIP_TO_CONTENT_LABELS[typedLocale]}
            </a>
            <JsonLd data={buildOrganizationJsonLd(typedLocale, dict.meta.description)} />
            <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#111827]">
              <Navbar locale={typedLocale} dict={dict} />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer locale={typedLocale} dict={dict} />
            </div>
          </>
        )}
      </body>
    </html>
  );
}
