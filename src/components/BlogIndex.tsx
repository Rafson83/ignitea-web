"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { LOCALE_META } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { BLOG_ARTICLES, type BlogCategory } from "@/data/blog";

interface BlogIndexProps {
  locale: Locale;
  dict: Dictionary;
}

export function BlogIndex({ locale, dict }: BlogIndexProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | BlogCategory>("all");
  const [query, setQuery] = useState("");

  const categoryOptions: Array<{ id: "all" | BlogCategory; label: string }> = [
    { id: "all", label: dict.blogSection.allCategory },
    {
      id: "ai",
      label: BLOG_ARTICLES.find((a) => a.category === "ai")?.locales[locale].categoryLabel ?? "AI",
    },
    {
      id: "webApp",
      label:
        BLOG_ARTICLES.find((a) => a.category === "webApp")?.locales[locale].categoryLabel ??
        "Web Apps",
    },
    {
      id: "strategy",
      label:
        BLOG_ARTICLES.find((a) => a.category === "strategy")?.locales[locale].categoryLabel ??
        "Strategy",
    },
  ];

  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!query.trim()) return true;
    const content = article.locales[locale];
    const q = query.toLowerCase();
    return (
      content.title.toLowerCase().includes(q) ||
      content.excerpt.toLowerCase().includes(q) ||
      content.categoryLabel.toLowerCase().includes(q)
    );
  });

  function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString(LOCALE_META[locale].htmlLang, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-y border-[#E5E7EB] py-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {categoryOptions.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={dict.blogSection.searchPlaceholder}
            placeholder={dict.blogSection.searchPlaceholder}
            className="w-full rounded-xl border border-[#E5E7EB] bg-white py-2 pl-9 pr-4 text-xs text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors focus:border-[#EA580C] focus:ring-2 focus:ring-[#EA580C]/20"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ignitea-card rounded-2xl px-8 py-16 text-center">
          <p className="text-base font-medium text-[#4B5563]">{dict.blogSection.noResults}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Featured First Article */}
          {(() => {
            const lead = filtered[0];
            const content = lead.locales[locale];
            return (
              <article className="ignitea-card ignitea-card-hover group grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-12">
                <Link
                  href={`/${locale}/blog/${lead.slug}`}
                  className="relative aspect-[16/10] overflow-hidden bg-[#F1F5F9] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
                >
                  <Image
                    src={lead.image}
                    alt={content.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                      <span className="rounded bg-[#FFF7ED] px-2 py-0.5 font-semibold text-[#C2410C]">
                        {content.categoryLabel}
                      </span>
                      <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt)}</time>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {lead.readTimeMinutes} {dict.blogSection.minRead}
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl">
                      <Link
                        href={`/${locale}/blog/${lead.slug}`}
                        className="transition-colors hover:text-[#EA580C]"
                      >
                        {content.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                      {content.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#E5E7EB] pt-5">
                    <span className="text-xs font-medium text-[#6B7280]">{lead.author}</span>
                    <Link
                      href={`/${locale}/blog/${lead.slug}`}
                      aria-label={`${dict.blogSection.readArticle}: ${content.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827] transition-colors hover:text-[#EA580C]"
                    >
                      <span>{dict.blogSection.readArticle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })()}

          {/* Remaining Grid */}
          {filtered.length > 1 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.slice(1).map((article) => {
                const content = article.locales[locale];
                return (
                  <article
                    key={article.slug}
                    className="ignitea-card ignitea-card-hover group flex flex-col overflow-hidden rounded-2xl"
                  >
                    <Link
                      href={`/${locale}/blog/${article.slug}`}
                      className="relative aspect-[16/10] overflow-hidden bg-[#F1F5F9]"
                    >
                      <Image
                        src={article.image}
                        alt={content.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        <span className="rounded bg-[#FFF7ED] px-2 py-0.5 text-[#C2410C]">
                          {content.categoryLabel}
                        </span>
                        <span>
                          {article.readTimeMinutes} {dict.blogSection.minRead}
                        </span>
                      </div>
                      <h2 className="mt-3 text-lg font-bold leading-snug text-[#111827]">
                        <Link
                          href={`/${locale}/blog/${article.slug}`}
                          className="transition-colors hover:text-[#EA580C]"
                        >
                          {content.title}
                        </Link>
                      </h2>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
                        {content.excerpt}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs">
                        <time dateTime={article.publishedAt} className="text-[#6B7280]">
                          {formatDate(article.publishedAt)}
                        </time>
                        <Link
                          href={`/${locale}/blog/${article.slug}`}
                          aria-label={`${dict.blogSection.readArticle}: ${content.title}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#111827] hover:text-[#EA580C]"
                        >
                          <span>{dict.blogSection.readArticle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
