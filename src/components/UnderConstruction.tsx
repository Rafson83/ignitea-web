import { Mail, ShieldCheck, Wrench } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { COMPANY_LEGAL } from "@/lib/site-config";
import { IgniteaLogo } from "./IgniteaLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface UnderConstructionProps {
  locale: Locale;
}

const COPY: Record<
  Locale,
  {
    badge: string;
    title: string;
    highlight: string;
    description: string;
    statusLabel: string;
    statusValue: string;
    contactLabel: string;
    privacyNote: string;
    footerNote: string;
  }
> = {
  pl: {
    badge: "STRONA W BUDOWIE · KONCEPT W PRZYGOTOWANIU",
    title: "Pracujemy nad nową odsłoną ",
    highlight: "Ignitea.pl",
    description:
      "Dopracowujemy finalną koncepcję, ofertę oraz zaplecze formalno-prawne projektu. Pełna wersja serwisu zostanie uruchomiona po zakończeniu prac przygotowawczych.",
    statusLabel: "Status projektu",
    statusValue: "Prace koncepcyjne i wdrożeniowe w toku",
    contactLabel: "Kontakt w sprawach projektu",
    privacyNote:
      "Ta strona ma charakter wyłącznie informacyjny. Nie zbieramy danych przez formularze ani nie stosujemy reklamowych plików cookies czy zewnętrznych skryptów śledzących.",
    footerNote: "Projekt w przygotowaniu · Strona nie stanowi oferty handlowej w rozumieniu art. 66 KC.",
  },
  en: {
    badge: "UNDER CONSTRUCTION · CONCEPT IN PREPARATION",
    title: "We are preparing the launch of ",
    highlight: "Ignitea.pl",
    description:
      "We are refining our product concept, service scope, and legal foundations. The full website will go live once all preparations are complete.",
    statusLabel: "Project status",
    statusValue: "Concept & engineering in progress",
    contactLabel: "Project inquiries",
    privacyNote:
      "This placeholder page is strictly informational. No personal data is collected via forms, and no advertising or third-party tracking cookies are used.",
    footerNote: "Project in preparation · Non-commercial placeholder page.",
  },
  de: {
    badge: "SEITE IM AUFBAU · KONZEPT IN VORBEREITUNG",
    title: "Wir arbeiten am Start von ",
    highlight: "Ignitea.pl",
    description:
      "Derzeit finalisieren wir das Konzept sowie die technischen und rechtlichen Grundlagen. Die vollständige Website wird nach Abschluss der Vorbereitungen freigeschaltet.",
    statusLabel: "Projektstatus",
    statusValue: "Konzeption und Aufbau laufen",
    contactLabel: "Kontakt",
    privacyNote:
      "Diese Seite dient ausschließlich der Information über den Aufbau. Es werden keine Formulare, Marketing-Cookies oder externen Tracking-Skripte eingesetzt.",
    footerNote: "Projekt in Vorbereitung · Rein informative Baustellenseite ohne kommerzielles Angebot.",
  },
  es: {
    badge: "SITIO EN CONSTRUCCIÓN · CONCEPTO EN PREPARACIÓN",
    title: "Estamos preparando el lanzamiento de ",
    highlight: "Ignitea.pl",
    description:
      "Estamos perfeccionando el concepto, el alcance y las bases legales del proyecto. La versión completa estará disponible al finalizar los preparativos.",
    statusLabel: "Estado del proyecto",
    statusValue: "Diseño y desarrollo en curso",
    contactLabel: "Contacto",
    privacyNote:
      "Esta página es estrictamente informativa. No recopilamos datos mediante formularios ni utilizamos cookies publicitarias ni rastreadores externos.",
    footerNote: "Proyecto en preparación · Página informativa sin oferta comercial.",
  },
};

export function UnderConstruction({ locale }: UnderConstructionProps) {
  const t = COPY[locale];
  const year = new Date().getFullYear();

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#FAFAFA] text-[#111827]">
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#FFF7ED] opacity-80 blur-3xl"
        aria-hidden="true"
      />

      {/* Minimal Header */}
      <header className="relative z-10 border-b border-[#E5E7EB]/80 bg-[#FAFAFA]/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-4xl items-center justify-between gap-4 px-5 sm:px-6">
          <IgniteaLogo />
          <LanguageSwitcher currentLocale={locale} compact />
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="relative z-10 mx-auto w-full max-w-4xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="ignitea-card rounded-3xl p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-3.5 py-1.5 ring-1 ring-[#EA580C]/20">
            <Wrench className="h-3.5 w-3.5 text-[#EA580C]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#C2410C]">
              {t.badge}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl">
            {t.title}
            <span className="text-[#EA580C]">{t.highlight}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
            {t.description}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-7 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-5">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                {t.statusLabel}
              </span>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#111827]">
                <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                <span>{t.statusValue}</span>
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-5">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                {t.contactLabel}
              </span>
              <a
                href={`mailto:${COMPANY_LEGAL.email}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#111827] transition-colors hover:text-[#EA580C]"
              >
                <Mail className="h-4 w-4 text-[#EA580C]" />
                <span>{COMPANY_LEGAL.email}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-[#F1F5F9]/80 px-4 py-3.5 text-xs leading-relaxed text-[#4B5563]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
            <span>{t.privacyNote}</span>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-2 px-5 py-6 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:px-6">
          <span>© {year} Ignitea.pl</span>
          <span>{t.footerNote}</span>
        </div>
      </footer>
    </div>
  );
}
