import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { LEGAL_UI_COPY } from "@/lib/legal";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { IgniteaLogo } from "./IgniteaLogo";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();
  const legalLabel = LEGAL_UI_COPY[locale].legalNavLabel;

  return (
    <footer className="no-print border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              href={`/${locale}`}
              aria-label={`Ignitea — ${dict.meta.title}`}
              className="inline-flex"
            >
              <IgniteaLogo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4B5563]">
              {dict.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                {dict.footer.languagesLabel}
              </span>
              <LanguageSwitcher currentLocale={locale} compact />
            </div>
          </div>

          {/* Landing sections */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
              {dict.footer.navigationTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#111827]">
              <li>
                <Link href={`/${locale}#idea`} className="transition-colors hover:text-[#EA580C]">
                  {dict.nav.idea}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#oferta`} className="transition-colors hover:text-[#EA580C]">
                  {dict.nav.offer}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}#proces`} className="transition-colors hover:text-[#EA580C]">
                  {dict.nav.process}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}#kontakt`}
                  className="transition-colors hover:text-[#EA580C]"
                >
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency resources */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
              {dict.footer.pagesTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#111827]">
              <li>
                <Link
                  href={`/${locale}/portfolio`}
                  className="transition-colors hover:text-[#EA580C]"
                >
                  {dict.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/blog`} className="transition-colors hover:text-[#EA580C]">
                  {dict.nav.blog}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/advisor`}
                  className="transition-colors hover:text-[#EA580C]"
                >
                  {dict.nav.advisor}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/privacy`}
                  className="transition-colors hover:text-[#EA580C]"
                >
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/legal`}
                  className="transition-colors hover:text-[#EA580C]"
                >
                  {legalLabel}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
              {dict.footer.contactTitle}
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href="mailto:kontakt@ignitea.pl"
                className="inline-flex items-center gap-2 font-semibold text-[#111827] transition-colors hover:text-[#EA580C]"
              >
                <Mail className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                <span>kontakt@ignitea.pl</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
              </a>
              <p className="font-mono text-xs text-[#6B7280]">ignitea.pl</p>
              <p className="text-xs leading-relaxed text-[#4B5563]">
                {dict.contact.locationValue}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>
            © {year} Ignitea.pl. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href={`/${locale}/legal`}
              className="font-medium text-[#4B5563] underline decoration-[#E5E7EB] underline-offset-4 transition-colors hover:text-[#EA580C]"
            >
              {legalLabel}
            </Link>
            <Link
              href={`/${locale}/privacy`}
              className="font-medium text-[#4B5563] underline decoration-[#E5E7EB] underline-offset-4 transition-colors hover:text-[#EA580C]"
            >
              {dict.footer.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
