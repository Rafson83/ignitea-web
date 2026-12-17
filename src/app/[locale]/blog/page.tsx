import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { BlogIndex } from "@/components/BlogIndex";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.blogTitle,
    description: dict.blogSection.subtitle,
  };
}

export default async function BlogPage({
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
      <div className="max-w-3xl pb-8">
        <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
          {dict.blogSection.eyebrow}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
          {dict.blogSection.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          {dict.blogSection.subtitle}
        </p>
      </div>

      <BlogIndex locale={typedLocale} dict={dict} />
    </div>
  );
}
