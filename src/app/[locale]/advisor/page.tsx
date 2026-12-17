import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { VirtualAdvisor } from "@/components/VirtualAdvisor";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.advisorTitle,
    description: dict.advisor.subtitle,
  };
}

export default async function AdvisorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-6 lg:px-8 lg:pt-14">
      <div className="no-print max-w-3xl pb-10">
        <span className="inline-block rounded-md bg-[#FFF7ED] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
          {dict.advisor.eyebrow}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
          {dict.advisor.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
          {dict.advisor.subtitle}
        </p>
      </div>

      <VirtualAdvisor locale={typedLocale} dict={dict} />
    </div>
  );
}
