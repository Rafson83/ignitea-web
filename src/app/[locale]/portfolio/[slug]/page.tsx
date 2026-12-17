import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { isValidLocale, LOCALES, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { buildPageMetadata, getAbsoluteUrl, getLocalizedPath } from "@/lib/seo";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { JsonLd, buildBreadcrumbJsonLd, buildCaseStudyJsonLd } from "@/components/JsonLd";
import { IS_UNDER_CONSTRUCTION } from "@/lib/site-config";

const BACK_TO_PORTFOLIO: Record<Locale, string> = {
  pl: "Wróć do portfolio",
  en: "Back to portfolio",
  de: "Zurück zum Portfolio",
  es: "Volver al portafolio",
};

const RELATED_CASES_TITLE: Record<Locale, string> = {
  pl: "Kolejne realizacje",
  en: "More case studies",
  de: "Weitere Fallstudien",
  es: "Otros casos de éxito",
};

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PORTFOLIO_ITEMS.map((item) => ({ locale, slug: item.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  if (IS_UNDER_CONSTRUCTION) return {};
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const item = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  if (!item) return {};
  const content = item.locales[locale];

  return buildPageMetadata({
    locale,
    title: `${content.title} (${item.client}) — Ignitea.pl`,
    description: content.summary,
    subPath: `/portfolio/${item.slug}`,
    image: item.image,
    imageAlt: content.imageAlt,
    keywords: [...item.stack, content.sector, "Ignitea"],
  });
}

export default async function PortfolioCasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  if (IS_UNDER_CONSTRUCTION) return null;

  const item = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  if (!item) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);
  const content = item.locales[typedLocale];
  const categoryLabel = dict.portfolioSection.categories[item.category];
  const related = PORTFOLIO_ITEMS.filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = [
    buildCaseStudyJsonLd({
      locale: typedLocale,
      slug: item.slug,
      title: content.title,
      description: content.summary,
      image: item.image,
      year: item.year,
      client: item.client,
      stack: item.stack,
    }),
    buildBreadcrumbJsonLd([
      { name: "Ignitea", url: getAbsoluteUrl(getLocalizedPath(typedLocale)) },
      {
        name: dict.nav.portfolio,
        url: getAbsoluteUrl(getLocalizedPath(typedLocale, "/portfolio")),
      },
      {
        name: content.title,
        url: getAbsoluteUrl(getLocalizedPath(typedLocale, `/portfolio/${item.slug}`)),
      },
    ]),
  ];

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <JsonLd data={jsonLd} />

      <Link
        href={`/${typedLocale}/portfolio`}
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4B5563] transition-colors hover:text-[#EA580C]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{BACK_TO_PORTFOLIO[typedLocale]}</span>
      </Link>

      <header className="mt-7 border-b border-[#E5E7EB] pb-9">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
          <span className="rounded bg-[#FFF7ED] px-2.5 py-1 font-semibold text-[#C2410C]">
            {categoryLabel}
          </span>
          <span>{item.year}</span>
          <span>{content.timeline}</span>
        </div>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
          {content.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs">
          <div>
            <span className="font-mono uppercase tracking-wider text-[#6B7280]">
              {dict.portfolioSection.clientLabel}:
            </span>{" "}
            <span className="font-semibold text-[#111827]">
              {item.client} ({content.sector})
            </span>
          </div>
          <div>
            <span className="font-mono uppercase tracking-wider text-[#6B7280]">
              {dict.portfolioSection.timelineLabel}:
            </span>{" "}
            <span className="font-semibold text-[#111827]">{content.timeline}</span>
          </div>
        </div>
      </header>

      <div className="relative mt-9 aspect-[16/9] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9]">
        <Image
          src={item.image}
          alt={content.imageAlt}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      {/* Challenge & Solution */}
      <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
            {dict.portfolioSection.challengeLabel}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            {content.challenge}
          </p>
        </section>

        <section className="rounded-2xl border border-[#EA580C]/25 bg-[#FFF7ED]/60 p-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            {dict.portfolioSection.solutionLabel}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#374151] sm:text-base">
            {content.solution}
          </p>
        </section>
      </div>

      {/* Results */}
      <section className="mt-9">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
          {dict.portfolioSection.resultsLabel}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {content.metrics.map((metric) => (
            <div key={metric.label} className="ignitea-card rounded-2xl p-5">
              <div className="text-3xl font-extrabold text-[#EA580C]">{metric.value}</div>
              <div className="mt-1.5 text-sm text-[#4B5563]">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="mt-9">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
          {dict.portfolioSection.stackLabel}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#111827]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Advisor CTA */}
      <div className="ignitea-card mt-12 rounded-2xl p-7 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
              {dict.advisorBanner.eyebrow}
            </span>
            <h2 className="mt-2 text-xl font-bold text-[#111827]">{dict.advisorBanner.title}</h2>
          </div>
          <Link
            href={`/${typedLocale}/advisor`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
          >
            <span>{dict.portfolioSection.startSimilarCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Related Case Studies */}
      {related.length > 0 && (
        <section className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
            {RELATED_CASES_TITLE[typedLocale]}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((rel) => {
              const relContent = rel.locales[typedLocale];
              return (
                <Link
                  key={rel.slug}
                  href={`/${typedLocale}/portfolio/${rel.slug}`}
                  className="ignitea-card ignitea-card-hover rounded-2xl p-6"
                >
                  <span className="rounded bg-[#FFF7ED] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C2410C]">
                    {dict.portfolioSection.categories[rel.category]}
                  </span>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#111827]">
                    {relContent.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6B7280]">
                    {rel.client} · {relContent.timeline}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
