"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { PORTFOLIO_ITEMS, type PortfolioCategory } from "@/data/portfolio";

interface PortfolioGridProps {
  locale: Locale;
  dict: Dictionary;
  limit?: number;
  showFilters?: boolean;
  headingLevel?: "h2" | "h3";
}

export function PortfolioGrid({
  locale,
  dict,
  limit,
  showFilters = true,
  headingLevel = "h3",
}: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | PortfolioCategory>("all");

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
  const HeadingTag = headingLevel;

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
                aria-pressed={active}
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
          const href = `/${locale}/portfolio/${item.slug}`;
          return (
            <article
              key={item.id}
              className="ignitea-card ignitea-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <Link
                href={href}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EA580C]"
              >
                <Image
                  src={item.image}
                  alt={content.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-lg bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C2410C] backdrop-blur-sm">
                    {categoryLabel}
                  </span>
                  <span className="rounded-lg bg-[#111827]/85 px-2 py-1 font-mono text-[10px] font-medium text-white">
                    {item.year}
                  </span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                  {item.client} · {content.sector}
                </p>
                <HeadingTag className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#111827]">
                  <Link href={href} className="transition-colors hover:text-[#EA580C]">
                    {content.title}
                  </Link>
                </HeadingTag>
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
                  <Link
                    href={href}
                    aria-label={`${dict.portfolioSection.readCaseStudy}: ${content.title}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111827] transition-colors hover:text-[#EA580C]"
                  >
                    <span>{dict.portfolioSection.readCaseStudy}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
