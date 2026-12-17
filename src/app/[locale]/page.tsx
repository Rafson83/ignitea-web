import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  SlidersHorizontal,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import { isValidLocale, LOCALE_META, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { HeroFlowDemo } from "@/components/HeroFlowDemo";
import { TimeSavingsDemo } from "@/components/TimeSavingsDemo";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd, buildWebSiteJsonLd } from "@/components/JsonLd";
import { BLOG_ARTICLES } from "@/data/blog";
import { IS_UNDER_CONSTRUCTION } from "@/lib/site-config";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (IS_UNDER_CONSTRUCTION) return null;

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);
  const latestPosts = BLOG_ARTICLES.slice(0, 3);

  const valueIcons = [Wrench, Workflow, SlidersHorizontal];
  const offerIcons = [Layers, Bot, Workflow];

  function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString(LOCALE_META[typedLocale].htmlLang, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <>
      <JsonLd data={buildWebSiteJsonLd(typedLocale, dict.meta.description)} />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#FAFAFA]">
        {/* Very subtle warm light glow behind hero */}
        <div
          className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#FFF7ED] blur-3xl opacity-80"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-3.5 py-1.5 ring-1 ring-[#EA580C]/20">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#C2410C]">
                  {dict.hero.eyebrow}
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[3.35rem]">
                {dict.hero.titlePart1}
                <span className="text-[#EA580C]">{dict.hero.titleHighlight}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
                {dict.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={`/${typedLocale}#kontakt`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#C2410C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${typedLocale}#idea`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#111827] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition-all hover:-translate-y-0.5 hover:bg-[#111827] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2"
                >
                  <span>{dict.hero.secondaryCta}</span>
                </Link>
              </div>

              <div className="mt-6">
                <Link
                  href={`/${typedLocale}/advisor`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] transition-colors hover:text-[#EA580C]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span className="underline decoration-[#E5E7EB] underline-offset-4">
                    {dict.hero.advisorQuickLink}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive UI Flow */}
            <div className="lg:col-span-6">
              <HeroFlowDemo flow={dict.hero.flow} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. IDEA / DLACZEGO IGNITEA */}
      <section id="idea" className="scroll-mt-20 border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              {dict.idea.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              {dict.idea.title}
            </h2>
            <p className="mt-5 text-base leading-[1.75] text-[#4B5563] sm:text-lg">
              {dict.idea.story}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {dict.idea.values.map((val, idx) => {
              const Icon = valueIcons[idx] ?? Wrench;
              return (
                <div
                  key={val.number}
                  className="ignitea-card ignitea-card-hover flex flex-col rounded-2xl p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#9CA3AF]">
                      {val.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[#111827]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CO BUDUJEMY (BENTO GRID + INTERACTIVE CALCULATOR) */}
      <section id="oferta" className="scroll-mt-20 border-b border-[#E5E7EB] bg-[#FAFAFA]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              {dict.offer.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              {dict.offer.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">{dict.offer.subtitle}</p>
          </div>

          {/* Bento Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {dict.offer.cards.map((card, idx) => {
              const Icon = offerIcons[idx] ?? Layers;
              const isFeatured = Boolean(card.featured);
              return (
                <div
                  key={card.title}
                  className={`ignitea-card ignitea-card-hover flex flex-col justify-between rounded-2xl p-7 sm:p-8 ${
                    isFeatured
                      ? "border-[#EA580C]/25 bg-gradient-to-br from-[#FFF7ED]/80 via-white to-white lg:col-span-7"
                      : idx === 1
                        ? "lg:col-span-5"
                        : "lg:col-span-12"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          isFeatured
                            ? "bg-[#FFF7ED] text-[#C2410C] ring-1 ring-[#EA580C]/20"
                            : "bg-[#F1F5F9] text-[#4B5563]"
                        }`}
                      >
                        {card.badge}
                      </span>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isFeatured
                            ? "bg-[#EA580C] text-white"
                            : "bg-[#F1F5F9] text-[#111827]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#111827]">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                      {card.description}
                    </p>
                  </div>

                  <ul
                    className={`mt-6 border-t border-[#E5E7EB] pt-5 text-sm text-[#111827] ${
                      idx === 2 ? "grid grid-cols-1 gap-3 sm:grid-cols-2" : "space-y-2.5"
                    }`}
                  >
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                        <span className="text-xs font-medium leading-relaxed text-[#374151] sm:text-sm">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Interactive Time Savings Demo */}
          <TimeSavingsDemo locale={typedLocale} calc={dict.offer.calculator} />
        </div>
      </section>

      {/* 4. JAK PRACUJEMY (4 KROKI NA TLE #F1F5F9) */}
      <section id="proces" className="scroll-mt-20 border-b border-[#E5E7EB] bg-[#F1F5F9]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-block rounded-md bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C] ring-1 ring-[#E5E7EB]">
              {dict.process.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              {dict.process.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              {dict.process.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.process.steps.map((item) => (
              <div
                key={item.step}
                className="ignitea-card ignitea-card-hover flex flex-col rounded-2xl p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] font-mono text-sm font-bold text-[#EA580C]">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WYBRANE REALIZACJE (PORTFOLIO) */}
      <section className="border-b border-[#E5E7EB] bg-[#FAFAFA]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                {dict.portfolioSection.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                {dict.portfolioSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                {dict.portfolioSection.subtitle}
              </p>
            </div>
            <Link
              href={`/${typedLocale}/portfolio`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
            >
              <span>{dict.portfolioSection.viewAll}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <PortfolioGrid locale={typedLocale} dict={dict} limit={3} showFilters={false} />
        </div>
      </section>

      {/* 6. VIRTUAL ADVISOR BANNER + LATEST BLOG */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          {/* Advisor Card */}
          <div className="rounded-2xl border border-[#EA580C]/25 bg-gradient-to-br from-[#FFF7ED] via-white to-[#F1F5F9]/60 p-8 shadow-xs sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#C2410C] ring-1 ring-[#EA580C]/20">
                  <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>{dict.advisorBanner.eyebrow}</span>
                </span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                  {dict.advisorBanner.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {dict.advisorBanner.description}
                </p>
              </div>
              <div className="lg:col-span-5">
                <ul className="space-y-2.5 text-sm text-[#111827]">
                  {dict.advisorBanner.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    href={`/${typedLocale}/advisor`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] sm:w-auto"
                  >
                    <span>{dict.advisorBanner.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <p className="mt-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
                    {dict.advisorBanner.badge}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Latest Blog Articles */}
          <div className="mt-20">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-md bg-[#F1F5F9] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B5563]">
                  {dict.blogSection.eyebrow}
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                  {dict.blogSection.title}
                </h2>
              </div>
              <Link
                href={`/${typedLocale}/blog`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
              >
                <span>{dict.blogSection.viewAll}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {latestPosts.map((article) => {
                const content = article.locales[typedLocale];
                return (
                  <article
                    key={article.slug}
                    className="ignitea-card ignitea-card-hover flex flex-col rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B7280]">
                      <span className="rounded bg-[#FFF7ED] px-2 py-0.5 text-[#C2410C]">
                        {content.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTimeMinutes} {dict.blogSection.minRead}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold leading-snug text-[#111827]">
                      <Link
                        href={`/${typedLocale}/blog/${article.slug}`}
                        className="transition-colors hover:text-[#EA580C]"
                      >
                        {content.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
                      {content.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs">
                      <time dateTime={article.publishedAt} className="text-[#6B7280]">
                        {formatDate(article.publishedAt)}
                      </time>
                      <Link
                        href={`/${typedLocale}/blog/${article.slug}`}
                        aria-label={`${dict.blogSection.readArticle}: ${content.title}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#111827] hover:text-[#EA580C]"
                      >
                        <span>{dict.blogSection.readArticle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. KONTAKT / CTA */}
      <section id="kontakt" className="scroll-mt-20 bg-[#FAFAFA]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#111827] p-6 shadow-xl sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <div className="text-white lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FB923C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  {dict.contact.eyebrow}
                </span>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  {dict.contact.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
                  {dict.contact.subtitle}
                </p>

                <div className="mt-8 space-y-4 border-t border-white/15 pt-7">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                      {dict.contact.directLabel}
                    </span>
                    <a
                      href="mailto:kontakt@ignitea.pl"
                      className="mt-1.5 inline-flex items-center gap-2 text-lg font-bold text-white transition-colors hover:text-[#FB923C]"
                    >
                      <Mail className="h-5 w-5 text-[#F97316]" />
                      <span>kontakt@ignitea.pl</span>
                    </a>
                  </div>
                  <p className="text-xs text-[#9CA3AF]">{dict.contact.locationValue}</p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm locale={typedLocale} dict={dict} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
