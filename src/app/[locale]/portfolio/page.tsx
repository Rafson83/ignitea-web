import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { PortfolioGrid } from "@/components/PortfolioGrid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.portfolioTitle,
    description: dict.portfolioSection.subtitle,
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <div className="max-w-3xl border-b border-[#E5E7EB] pb-10">
        <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
          {dict.portfolioSection.eyebrow}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
          {dict.portfolioSection.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          {dict.portfolioSection.subtitle}
        </p>
      </div>

      <div className="mt-8">
        <PortfolioGrid locale={typedLocale} dict={dict} showFilters />
      </div>

      {/* Bottom Advisor Callout */}
      <div className="ignitea-card mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
            {dict.advisorBanner.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111827]">
            {dict.advisorBanner.title}
          </h2>
        </div>
        <Link
          href={`/${typedLocale}/advisor`}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
        >
          <span>{dict.advisorBanner.cta}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
