import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.meta.privacyTitle,
    description: dict.privacy.intro,
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <Link
        href={`/${typedLocale}`}
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#4B5563] transition-colors hover:text-[#EA580C]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Ignitea.pl</span>
      </Link>

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
        {dict.privacy.title}
      </h1>
      <p className="mt-2 font-mono text-xs text-[#6B7280]">{dict.privacy.updated}</p>
      <p className="mt-6 text-base leading-relaxed text-[#4B5563]">{dict.privacy.intro}</p>

      <div className="mt-10 space-y-6">
        {dict.privacy.sections.map((sec) => (
          <section key={sec.heading} className="ignitea-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-[#111827]">{sec.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{sec.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
