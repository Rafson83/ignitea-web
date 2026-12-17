"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { IgniteaLogo } from "./IgniteaLogo";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  const anchorLinks = [
    { href: `/${locale}#idea`, label: dict.nav.idea },
    { href: `/${locale}#oferta`, label: dict.nav.offer },
    { href: `/${locale}#proces`, label: dict.nav.process },
  ];

  const pageLinks = [
    { href: `/${locale}/portfolio`, label: dict.nav.portfolio },
    { href: `/${locale}/blog`, label: dict.nav.blog },
    { href: `/${locale}/advisor`, label: dict.nav.advisor },
  ];

  const allNavLinks = [
    ...anchorLinks,
    ...pageLinks,
    { href: `/${locale}#kontakt`, label: dict.nav.contact },
  ];

  function isRouteActive(href: string): boolean {
    if (href.includes("#")) return false;
    return pathname.startsWith(href);
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E5E7EB]/90 bg-[#FAFAFA]/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href={`/${locale}`}
          onClick={() => setMobileOpen(false)}
          aria-label={`Ignitea — ${dict.meta.title}`}
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
        >
          <IgniteaLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
          {allNavLinks.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors focus:outline-none focus-visible:text-[#EA580C] ${
                  active ? "text-[#EA580C]" : "text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher currentLocale={locale} compact />
          <Link
            href={`/${locale}#kontakt`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
          >
            <span>{dict.nav.cta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Tablet / Mobile Controls */}
        <div className="flex items-center gap-2.5 xl:hidden">
          <LanguageSwitcher currentLocale={locale} compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-[#EA580C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-5 pb-7 pt-4 shadow-lg xl:hidden">
          <nav className="flex flex-col divide-y divide-[#F1F5F9]" aria-label="Mobile navigation">
            {allNavLinks.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-base font-semibold transition-colors ${
                    active ? "text-[#EA580C]" : "text-[#111827] hover:text-[#EA580C]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#9CA3AF]" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-5">
            <Link
              href={`/${locale}#kontakt`}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
            >
              <span>{dict.nav.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
