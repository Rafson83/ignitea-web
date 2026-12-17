"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, LOCALE_META, type Locale } from "@/lib/i18n";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  compact?: boolean;
}

export function LanguageSwitcher({ currentLocale, compact = false }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}`;

  function getLocalizedPath(targetLocale: Locale): string {
    const segments = pathname.split("/");
    if (segments.length > 1 && (LOCALES as readonly string[]).includes(segments[1])) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
  }

  return (
    <div
      className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-white p-0.5 text-xs"
      role="group"
      aria-label="Language switcher"
    >
      {LOCALES.map((loc) => {
        const active = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={getLocalizedPath(loc)}
            hrefLang={LOCALE_META[loc].htmlLang}
            title={LOCALE_META[loc].nativeName}
            className={`rounded-md font-mono font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
              compact ? "px-1.5 py-1 text-[10px]" : "px-2 py-1 text-[11px]"
            } ${
              active
                ? "bg-[#111827] text-white"
                : "text-[#4B5563] hover:bg-[#F1F5F9] hover:text-[#111827]"
            }`}
          >
            {LOCALE_META[loc].code}
          </Link>
        );
      })}
    </div>
  );
}
