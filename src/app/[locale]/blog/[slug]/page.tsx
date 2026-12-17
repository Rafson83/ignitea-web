import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { isValidLocale, LOCALES, LOCALE_META, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { buildPageMetadata, getAbsoluteUrl, getLocalizedPath } from "@/lib/seo";
import { BLOG_ARTICLES } from "@/data/blog";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { JsonLd, buildBlogPostingJsonLd, buildBreadcrumbJsonLd } from "@/components/JsonLd";
import { IS_UNDER_CONSTRUCTION } from "@/lib/site-config";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    BLOG_ARTICLES.map((article) => ({ locale, slug: article.slug }))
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
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  const content = article.locales[locale];

  return buildPageMetadata({
    locale,
    title: `${content.title} — Ignitea.pl`,
    description: content.excerpt,
    subPath: `/blog/${article.slug}`,
    type: "article",
    image: `/${locale}/blog/${article.slug}/opengraph-image`,
    imageAlt: content.imageAlt,
    publishedTime: article.publishedAt,
    authors: [article.author],
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  if (IS_UNDER_CONSTRUCTION) return null;

  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);
  const content = article.locales[typedLocale];
  const related = BLOG_ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);

  const formattedDate = new Date(article.publishedAt).toLocaleDateString(
    LOCALE_META[typedLocale].htmlLang,
    { year: "numeric", month: "long", day: "numeric" }
  );

  const jsonLd = [
    buildBlogPostingJsonLd({
      locale: typedLocale,
      slug: article.slug,
      title: content.title,
      description: content.excerpt,
      image: article.image,
      publishedAt: article.publishedAt,
      author: article.author,
      categoryLabel: content.categoryLabel,
      readTimeMinutes: article.readTimeMinutes,
    }),
    buildBreadcrumbJsonLd([
      { name: "Ignitea", url: getAbsoluteUrl(getLocalizedPath(typedLocale)) },
      { name: dict.nav.blog, url: getAbsoluteUrl(getLocalizedPath(typedLocale, "/blog")) },
      {
        name: content.title,
        url: getAbsoluteUrl(getLocalizedPath(typedLocale, `/blog/${article.slug}`)),
      },
    ]),
  ];

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <JsonLd data={jsonLd} />

      <Link
        href={`/${typedLocale}/blog`}
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4B5563] transition-colors hover:text-[#EA580C]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{dict.blogSection.backToBlog}</span>
      </Link>

      <header className="mt-7 border-b border-[#E5E7EB] pb-9">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
          <span className="rounded bg-[#FFF7ED] px-2.5 py-1 font-semibold text-[#C2410C]">
            {content.categoryLabel}
          </span>
          <time dateTime={article.publishedAt}>{formattedDate}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {article.readTimeMinutes} {dict.blogSection.minRead}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
          {content.excerpt}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[#111827]">{article.author}</div>
            <div className="text-xs text-[#6B7280]">{dict.blogSection.authorRole}</div>
          </div>
          <CopyLinkButton
            label={dict.blogSection.shareLink}
            copiedLabel={dict.blogSection.copiedLink}
          />
        </div>
      </header>

      <div className="relative mt-9 aspect-[16/9] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F1F5F9]">
        <Image
          src={article.image}
          alt={content.imageAlt}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      {/* Key Takeaways */}
      <div className="mt-9 rounded-2xl border border-[#EA580C]/25 bg-[#FFF7ED] p-6 sm:p-8">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
          {dict.blogSection.keyTakeaways}
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#111827]">
          {content.takeaways.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
              <span className="font-medium">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Article Body */}
      <div className="mt-10 space-y-9">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#111827]">
              {section.heading}
            </h2>
            <div className="mt-3.5 space-y-4 text-base leading-[1.8] text-[#374151]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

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
            <span>{dict.advisorBanner.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
            {dict.blogSection.relatedTitle}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/${typedLocale}/blog/${item.slug}`}
                className="ignitea-card ignitea-card-hover rounded-2xl p-6"
              >
                <span className="rounded bg-[#FFF7ED] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C2410C]">
                  {item.locales[typedLocale].categoryLabel}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-[#111827]">
                  {item.locales[typedLocale].title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
