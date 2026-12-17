"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { PORTFOLIO_ITEMS, type PortfolioCategory, type PortfolioItem } from "@/data/portfolio";

interface PortfolioGridProps {
  locale: Locale;
  dict: Dictionary;
  limit?: number;
  showFilters?: boolean;
}

export function PortfolioGrid({
  locale,
  dict,
  limit,
  showFilters = true,
}: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | PortfolioCategory>("all");
  const [activeCase, setActiveCase] = useState<PortfolioItem | null>(null);

  const categories: Array<{ id: "all" | PortfolioCategory; label: string }> = [
    { id: "all", label: dict.portfolioSection.allCategory },
    { id: "webApp", label: dict.portfolioSection.categories.webApp },
    { id: "website", label: dict.portfolioSection.categories.website },
    { id: "ai", label: dict.portfolioSection.categories.ai },
  ];

  const filtered = PORTFOLIO_ITEMS.filter((item) =>
    selectedCategory === "all" ? true : item.category === selectedCategory
  );
  const items = limit ? filtered.slice(0, limit) : filtered;

  return (
    <>
      {showFilters && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                  active
                    ? "border-[#111827] bg-[#111827] text-white"
                    : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#EA580C] hover:text-[#111827]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const content = item.locales[locale];
          const categoryLabel = dict.portfolioSection.categories[item.category];
          return (
            <article
              key={item.id}
              className="ignitea-card ignitea-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCase(item)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9] text-left focus:outline-none"
              >
                <img
                  src={item.image}
                  alt={content.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-lg bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C2410C] backdrop-blur-sm">
                    {categoryLabel}
                  </span>
                  <span className="rounded-lg bg-[#111827]/85 px-2 py-1 font-mono text-[10px] font-medium text-white">
                    {item.year}
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                  {item.client} · {content.sector}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#111827]">
                  <button
                    type="button"
                    onClick={() => setActiveCase(item)}
                    className="text-left transition-colors hover:text-[#EA580C]"
                  >
                    {content.title}
                  </button>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
                  {content.summary}
                </p>

                {/* Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-[#F1F5F9]/80 p-3.5">
                  {content.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="text-base font-extrabold text-[#EA580C]">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-tight text-[#4B5563]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between pt-1">
                  <span className="font-mono text-[11px] text-[#6B7280]">{content.timeline}</span>
                  <button
                    type="button"
                    onClick={() => setActiveCase(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111827] transition-colors hover:text-[#EA580C]"
                  >
                    <span>{dict.portfolioSection.readCaseStudy}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Case Study Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/55 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E7EB] bg-white/95 px-6 py-4 backdrop-blur-sm sm:px-8">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-[#FFF7ED] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2410C]">
                  {dict.portfolioSection.categories[activeCase.category]}
                </span>
                <span className="font-mono text-xs text-[#6B7280]">{activeCase.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label={dict.portfolioSection.closeModal}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-[#EA580C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/8] w-full overflow-hidden bg-[#F1F5F9]">
              <img
                src={activeCase.image}
                alt={activeCase.locales[locale].title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-[#E5E7EB] pb-4 text-xs">
                <div>
                  <span className="font-mono uppercase tracking-wider text-[#6B7280]">
                    {dict.portfolioSection.clientLabel}:
                  </span>{" "}
                  <span className="font-semibold text-[#111827]">
                    {activeCase.client} ({activeCase.locales[locale].sector})
                  </span>
                </div>
                <div>
                  <span className="font-mono uppercase tracking-wider text-[#6B7280]">
                    {dict.portfolioSection.timelineLabel}:
                  </span>{" "}
                  <span className="font-semibold text-[#111827]">
                    {activeCase.locales[locale].timeline}
                  </span>
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl">
                {activeCase.locales[locale].title}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                    {dict.portfolioSection.challengeLabel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {activeCase.locales[locale].challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-[#EA580C]/25 bg-[#FFF7ED]/50 p-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2410C]">
                    {dict.portfolioSection.solutionLabel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                    {activeCase.locales[locale].solution}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  {dict.portfolioSection.resultsLabel}
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeCase.locales[locale].metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[#E5E7EB] bg-white p-4"
                    >
                      <div className="text-2xl font-extrabold text-[#EA580C]">{metric.value}</div>
                      <div className="mt-1 text-xs text-[#4B5563]">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                  {dict.portfolioSection.stackLabel}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeCase.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-xs font-medium text-[#111827]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveCase(null)}
                  className="text-xs font-semibold text-[#6B7280] hover:text-[#111827]"
                >
                  {dict.portfolioSection.closeModal}
                </button>
                <Link
                  href={`/${locale}/advisor`}
                  onClick={() => setActiveCase(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                >
                  <span>{dict.portfolioSection.startSimilarCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
