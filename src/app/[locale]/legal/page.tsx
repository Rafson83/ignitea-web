import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { getLegalNoticeDocument, getPrivacyDocument } from "@/lib/legal";
import { IS_UNDER_CONSTRUCTION } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  if (IS_UNDER_CONSTRUCTION) return {};
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const doc = getLegalNoticeDocument(locale);
  return {
    title: doc.metaTitle,
    description: doc.metaDescription,
  };
}

export default async function LegalNoticePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (IS_UNDER_CONSTRUCTION) return null;

  const typedLocale: Locale = locale;
  const doc = getLegalNoticeDocument(typedLocale);
  const privacyDoc = getPrivacyDocument(typedLocale);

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
        {doc.title}
      </h1>
      <p className="mt-2 font-mono text-xs text-[#6B7280]">{doc.updated}</p>
      <p className="mt-6 text-base leading-relaxed text-[#4B5563]">{doc.intro}</p>

      <div className="mt-10 space-y-6">
        {doc.sections.map((sec) => (
          <section key={sec.heading} className="ignitea-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-[#111827]">{sec.heading}</h2>
            <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#4B5563]">
              {sec.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280]">
        <Link
          href={`/${typedLocale}/privacy`}
          className="font-semibold text-[#111827] underline decoration-[#E5E7EB] underline-offset-4 transition-colors hover:text-[#EA580C]"
        >
          {privacyDoc.navLabel}
        </Link>
      </div>
    </div>
  );
}
