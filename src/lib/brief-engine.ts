import type { Locale } from "./i18n";
import { LOCALE_META } from "./i18n";

export interface BriefInput {
  locale: Locale;
  companyName: string;
  contactName: string;
  contactEmail: string;
  industry: string;
  teamSize: string;
  projectTypes: string[];
  aiFeatures: string[];
  goals: string;
  timeline: string;
  budget: string;
  languagesCount: string;
  existingUrl: string;
}

export interface BriefRoadmapPhase {
  phase: string;
  duration: string;
  focus: string;
}

export interface GeneratedBrief {
  referenceId: string;
  generatedAt: string;
  engine: "smart" | "gemini-ai";
  companyName: string;
  contactName: string;
  contactEmail: string;
  industryLabel: string;
  executiveSummary: string;
  architectureStack: string[];
  deliverables: string[];
  aiModules: string[];
  roadmap: BriefRoadmapPhase[];
  investmentRange: string;
  estimatedWeeks: string;
  kpis: string[];
  nextSteps: string[];
}

const INDUSTRY_LABELS: Record<string, Record<Locale, string>> = {
  "b2b-services": {
    pl: "Usługi B2B i doradztwo",
    en: "B2B Services & Consulting",
    de: "B2B-Dienstleistungen & Beratung",
    es: "Servicios B2B y consultoría",
  },
  ecommerce: {
    pl: "E-commerce i handel",
    en: "E-commerce & Retail",
    de: "E-Commerce & Handel",
    es: "E-commerce y comercio",
  },
  manufacturing: {
    pl: "Produkcja i przemysł",
    en: "Manufacturing & Industry",
    de: "Produktion & Industrie",
    es: "Industria y fabricación",
  },
  healthcare: {
    pl: "Medycyna i kliniki",
    en: "Healthcare & Clinics",
    de: "Gesundheitswesen & Kliniken",
    es: "Salud y clínicas",
  },
  "real-estate": {
    pl: "Nieruchomości i architektura",
    en: "Real Estate & Architecture",
    de: "Immobilien & Architektur",
    es: "Inmobiliaria y arquitectura",
  },
  "finance-legal": {
    pl: "Finanse i kancelarie prawne",
    en: "Finance & Legal Practice",
    de: "Finanzen & Rechtsberatung",
    es: "Finanzas y despachos legales",
  },
  hospitality: {
    pl: "Turystyka i gastronomia",
    en: "Hospitality & Travel",
    de: "Hotellerie & Gastronomie",
    es: "Turismo y hostelería",
  },
  other: {
    pl: "Sektor MŚP",
    en: "SMB Sector",
    de: "KMU-Sektor",
    es: "Sector Pyme",
  },
};

const DELIVERABLES_MAP: Record<string, Record<Locale, string[]>> = {
  "corporate-site": {
    pl: [
      "Autorski projekt UX/UI w estetyce editorial dopasowany do grupy docelowej",
      "Szybki frontend Next.js + techniczne SEO, Schema.org i Core Web Vitals 95+",
      "Intuicyjny system zarządzania treścią (CMS) do edycji oferty i bloga",
    ],
    en: [
      "Bespoke editorial UX/UI design system aligned with your brand positioning",
      "High-performance Next.js frontend with technical SEO and 95+ Core Web Vitals",
      "Intuitive CMS setup for managing case studies, landing pages, and blog content",
    ],
    de: [
      "Individuelles Editorial UX/UI-Designsystem passend zur Markenpositionierung",
      "Performantes Next.js-Frontend mit technischem SEO und 95+ Core Web Vitals",
      "Intuitives CMS zur Pflege von Leistungen, Fallstudien und Blogbeiträgen",
    ],
    es: [
      "Sistema de diseño editorial UX/UI a medida alineado con tu marca",
      "Frontend ultrarrápido en Next.js con SEO técnico y 95+ en Core Web Vitals",
      "CMS intuitivo para gestionar casos de estudio, servicios y blog",
    ],
  },
  "web-app": {
    pl: [
      "Dedykowana aplikacja webowa z bezpiecznym logowaniem i rolami użytkowników",
      "Relacyjna baza danych PostgreSQL, panel administracyjny i logika biznesowa API",
      "Integracje z zewnętrznymi narzędziami (CRM, płatności, fakturowanie, e-mail)",
    ],
    en: [
      "Custom authenticated web application with role-based access control",
      "PostgreSQL database schema, admin dashboard, and resilient API layer",
      "Third-party integrations (CRM, payments, invoicing, automated notifications)",
    ],
    de: [
      "Maßgeschneiderte Webanwendung mit sicherem Login und Rollenkonzept",
      "PostgreSQL-Datenbankarchitektur, Admin-Dashboard und stabile API-Schicht",
      "Integrationen zu CRM, Zahlungsanbietern, Rechnungsstellung & E-Mail",
    ],
    es: [
      "Aplicación web a medida con autenticación segura y control de roles",
      "Base de datos PostgreSQL, panel de administración y capa API escalable",
      "Integraciones con CRM, pagos online, facturación y notificaciones",
    ],
  },
  "ecommerce-custom": {
    pl: [
      "Platforma zamówień B2B/B2C z indywidualnymi cennikami i koszykiem ofertowym",
      "Interaktywny konfigurator oferty lub katalog z filtrowaniem parametrów",
      "Bezpieczne płatności online (Stripe / Przelewy24) i automatyczne faktury",
    ],
    en: [
      "Custom B2B/B2C ordering flow with tiered pricing and structured cart",
      "Interactive product/service configurator with parametric filtering",
      "Online payment processing (Stripe) and automated invoice generation",
    ],
    de: [
      "B2B/B2C-Bestellplattform mit kundenspezifischen Preisen und Angebotskorb",
      "Interaktiver Angebotskonfigurator oder Katalog mit technischer Filterung",
      "Sichere Online-Zahlungen (Stripe) und automatisierte Rechnungsprozesse",
    ],
    es: [
      "Plataforma de pedidos B2B/B2C con tarifas personalizadas y carrito comercial",
      "Configurador interactivo o catálogo técnico con filtros avanzados",
      "Pagos seguros online (Stripe) y emisión automática de facturas",
    ],
  },
  "ai-integration": {
    pl: [
      "Dedykowana warstwa API AI (Gemini) z kontrolą kosztów, limitami i bezpieczeństwem danych",
      "Zaprojektowane prompt-workflow oraz ewaluacja jakości odpowiedzi na realnych przypadkach",
      "Panel monitorowania zapytań oraz mechanizm przekazania rozmowy do zespołu",
    ],
    en: [
      "Dedicated AI API layer (Gemini) with cost guardrails, rate limiting, and data privacy",
      "Engineered prompt workflows evaluated against your real commercial scenarios",
      "Conversation logging dashboard with smooth human-in-the-loop handoff",
    ],
    de: [
      "Dedizierte KI-API-Schicht (Gemini) mit Kostenkontrolle, Limits und Datenschutz",
      "Strukturierte Prompt-Workflows getestet an realen Geschäftsszenarien",
      "Monitoring-Dashboard mit nahtloser Übergabe an Ihr Vertriebsteam",
    ],
    es: [
      "Capa API de IA dedicada (Gemini) con control de costes, límites y privacidad",
      "Flujos de prompts diseñados y evaluados sobre casos reales de tu empresa",
      "Panel de seguimiento con derivación fluida al equipo humano",
    ],
  },
  "redesign-seo": {
    pl: [
      "Audyt UX/konwersji oraz migracja obecnych adresów URL (przekierowania 301 bez utraty SEO)",
      "Odświeżona identyfikacja cyfrowa, hierarchia treści i czytelne ścieżki CTA",
      "Optymalizacja wydajności mobilnej oraz konfiguracja analityki zdarzeń",
    ],
    en: [
      "UX & conversion audit plus full SEO-safe URL migration (301 redirect map)",
      "Refreshed editorial design language, sharper messaging hierarchy, and clear CTAs",
      "Mobile speed optimization and privacy-friendly conversion analytics",
    ],
    de: [
      "UX- & Conversion-Audit inklusive verlustfreier SEO-Migration (301-Weiterleitungen)",
      "Modernisierte digitale Markenführung, klare Inhaltsstruktur und starke CTAs",
      "Mobile Performance-Optimierung und datenschutzkonforme Conversion-Analyse",
    ],
    es: [
      "Auditoría UX/conversión y migración SEO segura (redirecciones 301)",
      "Renovación visual editorial, jerarquía de mensajes y llamadas a la acción claras",
      "Optimización de velocidad móvil y analítica de conversión",
    ],
  },
};

const AI_MODULES_MAP: Record<string, Record<Locale, string>> = {
  "lead-advisor": {
    pl: "Wirtualny doradca ofertowy 24/7 — interaktywna kwalifikacja klienta i generowanie briefu PDF/Markdown",
    en: "24/7 Virtual Proposal Advisor — interactive client qualification and automated PDF/Markdown offer brief",
    de: "24/7 Virtueller Angebotsberater — interaktive Qualifizierung und automatisches PDF/Markdown-Briefing",
    es: "Asesor Virtual de Propuestas 24/7 — cualificación interactiva y generación automática de brief PDF/Markdown",
  },
  "knowledge-rag": {
    pl: "Firmowa baza wiedzy AI (RAG) — precyzyjne odpowiedzi na podstawie PDF, katalogów i procedur z cytowaniem źródeł",
    en: "Private Company Knowledge RAG — grounded answers from internal PDFs, catalogs, and SOPs with exact citations",
    de: "Interne KI-Wissensdatenbank (RAG) — verlässliche Antworten aus PDFs, Katalogen und Richtlinien mit Quellenangabe",
    es: "Base de Conocimiento IA Privada (RAG) — respuestas verificadas desde catálogos y manuales con citas exactas",
  },
  "crm-automation": {
    pl: "Automatyzacja CRM i e-mail — automatyczne streszczenia zapytań, ocena potencjału leada i gotowe drafty odpowiedzi",
    en: "CRM & Email Triage Automation — automatic inquiry summaries, lead scoring, and ready-to-send response drafts",
    de: "CRM- & E-Mail-Automatisierung — automatische Zusammenfassungen, Lead-Bewertung und Antwortentwürfe",
    es: "Automatización CRM y Correo — resúmenes automáticos de solicitudes, scoring de leads y borradores listos",
  },
  "multilingual-ai": {
    pl: "Wielojęzyczna obsługa AI — natychmiastowe odpowiedzi i kwalifikacja klientów w językach PL, EN, DE i ES",
    en: "Multilingual AI Concierge — instant buyer guidance and qualification across PL, EN, DE, and ES",
    de: "Mehrsprachiger KI-Assistent — sofortige Beratung und Vorqualifizierung auf PL, EN, DE und ES",
    es: "Atención IA Multilingüe — orientación y cualificación instantánea en PL, EN, DE y ES",
  },
  "analytics-ai": {
    pl: "Inteligentne raporty zarządcze — cotygodniowe podsumowania sprzedaży, konwersji i trendów w języku naturalnym",
    en: "Executive AI Analytics — weekly natural-language summaries of pipeline health, conversion, and anomalies",
    de: "KI-Management-Reporting — wöchentliche Zusammenfassungen zu Vertrieb, Conversion und Trends",
    es: "Analítica Ejecutiva con IA — resúmenes semanales en lenguaje natural sobre ventas y conversión",
  },
  "none-yet": {
    pl: "Architektura «AI-Ready» — czyste API i ustrukturyzowany model danych gotowy na wpięcie modułów AI w kolejnym etapie",
    en: "AI-Ready Foundation — structured data model and modular API routes prepared for seamless future AI adoption",
    de: "«AI-Ready»-Architektur — strukturierte Datenmodelle und modulare APIs für spätere KI-Erweiterungen",
    es: "Arquitectura «AI-Ready» — modelo de datos estructurado y APIs modulares listas para integrar IA en la fase 2",
  },
};

function computePricingAndWeeks(input: BriefInput): {
  minEur: number;
  maxEur: number;
  minWeeks: number;
  maxWeeks: number;
} {
  let minEur = 0;
  let maxEur = 0;
  let minWeeks = 2;
  let maxWeeks = 3;

  const types = input.projectTypes.length > 0 ? input.projectTypes : ["corporate-site"];

  for (const t of types) {
    if (t === "corporate-site") {
      minEur += 3200;
      maxEur += 5800;
      minWeeks += 2;
      maxWeeks += 3;
    } else if (t === "web-app") {
      minEur += 7500;
      maxEur += 15500;
      minWeeks += 4;
      maxWeeks += 6;
    } else if (t === "ecommerce-custom") {
      minEur += 6500;
      maxEur += 13500;
      minWeeks += 3;
      maxWeeks += 5;
    } else if (t === "ai-integration") {
      minEur += 3500;
      maxEur += 7500;
      minWeeks += 2;
      maxWeeks += 3;
    } else if (t === "redesign-seo") {
      minEur += 2800;
      maxEur += 5200;
      minWeeks += 2;
      maxWeeks += 3;
    }
  }

  const activeAi = input.aiFeatures.filter((f) => f !== "none-yet");
  if (activeAi.length > 0) {
    const aiAddonMin = activeAi.length * 1200;
    const aiAddonMax = activeAi.length * 2400;
    minEur += aiAddonMin;
    maxEur += aiAddonMax;
    minWeeks += Math.min(2, Math.ceil(activeAi.length / 2));
    maxWeeks += Math.min(4, activeAi.length);
  }

  if (input.languagesCount === "2") {
    minEur += 800;
    maxEur += 1500;
    maxWeeks += 1;
  } else if (input.languagesCount === "4") {
    minEur += 1800;
    maxEur += 3400;
    minWeeks += 1;
    maxWeeks += 2;
  }

  if (types.length > 1) {
    // Bundle efficiency discount for combined tracks
    minEur = Math.round((minEur * 0.88) / 100) * 100;
    maxEur = Math.round((maxEur * 0.88) / 100) * 100;
    minWeeks = Math.max(4, Math.round(minWeeks * 0.78));
    maxWeeks = Math.max(minWeeks + 2, Math.round(maxWeeks * 0.78));
  }

  if (input.timeline === "urgent") {
    minEur = Math.round((minEur * 1.12) / 100) * 100;
    maxEur = Math.round((maxEur * 1.12) / 100) * 100;
    minWeeks = Math.max(3, minWeeks - 1);
    maxWeeks = Math.max(minWeeks + 1, maxWeeks - 2);
  }

  return { minEur, maxEur, minWeeks, maxWeeks };
}

function formatMoneyRange(minEur: number, maxEur: number, locale: Locale): string {
  const currency = LOCALE_META[locale].currency;
  if (currency === "PLN") {
    const rate = 4.25;
    const minPln = Math.round((minEur * rate) / 500) * 500;
    const maxPln = Math.round((maxEur * rate) / 500) * 500;
    const fmt = new Intl.NumberFormat("pl-PL");
    return `${fmt.format(minPln)} – ${fmt.format(maxPln)} PLN netto`;
  }
  const fmt = new Intl.NumberFormat(locale === "de" ? "de-DE" : locale === "es" ? "es-ES" : "en-IE");
  if (locale === "en") {
    return `€${fmt.format(minEur)} – €${fmt.format(maxEur)} (excl. VAT)`;
  }
  if (locale === "de") {
    return `${fmt.format(minEur)} – ${fmt.format(maxEur)} € zzgl. MwSt.`;
  }
  return `${fmt.format(minEur)} – ${fmt.format(maxEur)} € + IVA`;
}

export function generateDeterministicBrief(input: BriefInput): GeneratedBrief {
  const { locale } = input;
  const company = input.companyName.trim() || (locale === "pl" ? "Twoja Firma" : locale === "de" ? "Ihr Unternehmen" : locale === "es" ? "Tu Empresa" : "Your Company");
  const contact = input.contactName.trim() || "—";
  const industryLabel = INDUSTRY_LABELS[input.industry]?.[locale] ?? INDUSTRY_LABELS.other[locale];
  const types = input.projectTypes.length > 0 ? input.projectTypes : ["corporate-site"];
  const aiSelected = input.aiFeatures.length > 0 ? input.aiFeatures : ["none-yet"];

  const { minEur, maxEur, minWeeks, maxWeeks } = computePricingAndWeeks(input);
  const investmentRange = formatMoneyRange(minEur, maxEur, locale);
  const weeksWord =
    locale === "pl" ? "tygodni" : locale === "de" ? "Wochen" : locale === "es" ? "semanas" : "weeks";
  const estimatedWeeks = `${minWeeks}–${maxWeeks} ${weeksWord}`;

  const now = new Date();
  const refSuffix = Math.floor(1000 + Math.random() * 9000);
  const referenceId = `IGN-${now.getFullYear()}-${refSuffix}`;
  const generatedAt = now.toLocaleDateString(LOCALE_META[locale].htmlLang, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const architectureStack: string[] = ["Next.js (App Router)", "TypeScript", "Tailwind CSS"];
  if (types.includes("web-app") || types.includes("ecommerce-custom")) {
    architectureStack.push("PostgreSQL / Prisma", "REST & Webhook Integrations", "Role-Based Auth");
  }
  if (types.includes("corporate-site") || types.includes("redesign-seo")) {
    architectureStack.push("Headless CMS", "Technical SEO & Schema.org");
  }
  if (aiSelected.some((a) => a !== "none-yet") || types.includes("ai-integration")) {
    architectureStack.push("Google Gemini API (@google/genai)", "Grounded Knowledge Retrieval (RAG)");
  }
  if (input.languagesCount === "4") {
    architectureStack.push("Localized URL Routing (PL / EN / DE / ES)");
  } else if (input.languagesCount === "2") {
    architectureStack.push("Bilingual i18n Routing");
  }

  const deliverables: string[] = [];
  for (const t of types) {
    const items = DELIVERABLES_MAP[t]?.[locale];
    if (items) deliverables.push(...items);
  }

  const aiModules = aiSelected.map((id) => AI_MODULES_MAP[id]?.[locale]).filter(Boolean) as string[];

  const goalExcerpt = input.goals.trim();

  const executiveSummaryByLocale: Record<Locale, string> = {
    pl: `Niniejszy brief definiuje koncepcję wdrożenia cyfrowego dla ${company} (branża: ${industryLabel}). Projekt łączy nowoczesną architekturę webową z celowanymi rozwiązaniami automatyzacji i AI, zaprojektowanymi specjalnie pod realia sektora MŚP.${goalExcerpt ? ` Główny priorytet biznesowy określony w wywiadzie: „${goalExcerpt}”.` : ""} Rekomendujemy realizację w modelu etapowym (${estimatedWeeks}), pozwalającym na szybkie uruchomienie pierwszej wartości biznesowej przy pełnej kontroli nad budżetem.`,
    en: `This brief outlines a tailored digital implementation plan for ${company} (${industryLabel}). The proposed architecture pairs modern web engineering with pragmatic AI workflows built specifically for SMB commercial impact.${goalExcerpt ? ` Stated primary objective: "${goalExcerpt}".` : ""} We recommend a phased delivery roadmap (${estimatedWeeks}) to ship measurable business value quickly while maintaining predictable budget governance.`,
    de: `Dieses Briefing definiert ein maßgeschneidertes Digital- und KI-Konzept für ${company} (Branche: ${industryLabel}). Die empfohlene Architektur verbindet moderne Webentwicklung mit praxisnahen KI-Workflows speziell für den Mittelstand.${goalExcerpt ? ` Zentrales Projektziel laut Eingabe: „${goalExcerpt}“.` : ""} Wir empfehlen eine strukturierte Umsetzung in klaren Phasen (${estimatedWeeks}), um rasch messbaren Nutzen bei voller Budgettransparenz zu erreichen.`,
    es: `Este brief define un plan de implementación digital a medida para ${company} (sector: ${industryLabel}). La propuesta combina ingeniería web moderna con flujos prácticos de IA diseñados para maximizar el retorno en pymes.${goalExcerpt ? ` Objetivo prioritario indicado: «${goalExcerpt}».` : ""} Recomendamos una ejecución por fases (${estimatedWeeks}) orientada a lanzar valor comercial rápido con total control presupuestario.`,
  };

  const roadmapByLocale: Record<Locale, BriefRoadmapPhase[]> = {
    pl: [
      {
        phase: "Etap 1 — Odkrywanie & Architektura",
        duration: "Tydzień 1",
        focus: "Warsztat kickoff, finalna specyfikacja zakresu, mapa ekranów oraz dobór źródeł danych dla modułów AI.",
      },
      {
        phase: "Etap 2 — Projekt UX/UI & Prototyp",
        duration: "Tydzień 2",
        focus: "Makiety w estetyce premium, system komponentów, architektura wielojęzyczna i akceptacja klikalnego prototypu.",
      },
      {
        phase: "Etap 3 — Programowanie & Integracje AI",
        duration: `Tydzień 3–${Math.max(4, maxWeeks - 1)}`,
        focus: "Implementacja aplikacji/strony, podpięcie CRM, baz danych, wirtualnego doradcy AI oraz testy responsywności.",
      },
      {
        phase: "Etap 4 — QA, Wdrożenie & Szkolenie",
        duration: `Tydzień ${maxWeeks}`,
        focus: "Audyt wydajności (Core Web Vitals), testy bezpieczeństwa, publikacja produkcyjna i szkolenie zespołu.",
      },
    ],
    en: [
      {
        phase: "Phase 1 — Discovery & Architecture",
        duration: "Week 1",
        focus: "Kickoff workshop, technical specification, sitemap/data model, and AI workflow blueprint.",
      },
      {
        phase: "Phase 2 — Editorial UX/UI & Prototype",
        duration: "Week 2",
        focus: "Interactive wireframes, visual design system, multilingual structure, and stakeholder sign-off.",
      },
      {
        phase: "Phase 3 — Engineering & AI Integration",
        duration: `Weeks 3–${Math.max(4, maxWeeks - 1)}`,
        focus: "Core web development, CRM/API integrations, AI module tuning, and responsive cross-device QA.",
      },
      {
        phase: "Phase 4 — Launch, Analytics & Handover",
        duration: `Week ${maxWeeks}`,
        focus: "Core Web Vitals tuning, security review, production deployment, and team onboarding.",
      },
    ],
    de: [
      {
        phase: "Phase 1 — Analyse & Architektur",
        duration: "Woche 1",
        focus: "Kickoff-Workshop, technische Spezifikation, Datenmodell und KI-Prozessdesign.",
      },
      {
        phase: "Phase 2 — Editorial UX/UI & Prototyp",
        duration: "Woche 2",
        focus: "Interaktive Prototypen, Designsystem, Mehrsprachigkeit und Freigabe aller Kernansichten.",
      },
      {
        phase: "Phase 3 — Entwicklung & KI-Integration",
        duration: `Woche 3–${Math.max(4, maxWeeks - 1)}`,
        focus: "Umsetzung der Webplattform, CRM/API-Anbindungen, KI-Module und responsives Testing.",
      },
      {
        phase: "Phase 4 — Go-Live & Übergabe",
        duration: `Woche ${maxWeeks}`,
        focus: "Performance-Feinschliff, Sicherheitsprüfung, Produktivschaltung und Teamschulung.",
      },
    ],
    es: [
      {
        phase: "Fase 1 — Descubrimiento y Arquitectura",
        duration: "Semana 1",
        focus: "Taller inicial, especificación técnica, modelo de datos y diseño de flujos de IA.",
      },
      {
        phase: "Fase 2 — Diseño UX/UI y Prototipo",
        duration: "Semana 2",
        focus: "Prototipos navegables, sistema visual editorial, estructura multilingüe y validación.",
      },
      {
        phase: "Fase 3 — Desarrollo e Integraciones IA",
        duration: `Semanas 3–${Math.max(4, maxWeeks - 1)}`,
        focus: "Construcción web, conexiones con CRM/API, calibración de módulos IA y QA responsivo.",
      },
      {
        phase: "Fase 4 — Lanzamiento y Formación",
        duration: `Semana ${maxWeeks}`,
        focus: "Optimización de rendimiento, revisión de seguridad, despliegue y capacitación del equipo.",
      },
    ],
  };

  const kpisByLocale: Record<Locale, string[]> = {
    pl: [
      "Wzrost liczby zakwalifikowanych zapytań ofertowych o 40–110% w pierwszych 90 dniach",
      "Skrócenie czasu przygotowania wstępnej oferty lub obsługi klienta o min. 50%",
      "Wynik wydajności Google Lighthouse 95+ na urządzeniach mobilnych i desktopowych",
      "Pełna gotowość do skalowania sprzedaży na kolejne rynki europejskie",
    ],
    en: [
      "40–110% lift in qualified commercial inquiries within the first 90 days post-launch",
      "At least 50% reduction in manual scoping, quoting, or repetitive inquiry triage",
      "95+ Google Lighthouse performance across mobile and desktop viewports",
      "Reusable technical foundation ready for rapid European multi-market expansion",
    ],
    de: [
      "40–110 % mehr qualifizierte Geschäftsanfragen in den ersten 90 Tagen nach Go-Live",
      "Mindestens 50 % weniger Zeitaufwand bei Vorqualifizierung und Erstangeboten",
      "95+ Google Lighthouse Performance auf Mobilgeräten und Desktop",
      "Skalierbare technische Basis für weitere europäische Zielmärkte",
    ],
    es: [
      "Incremento del 40–110% en solicitudes comerciales cualificadas en los primeros 90 días",
      "Reducción mínima del 50% en tareas manuales de presupuesto y atención inicial",
      "Rendimiento 95+ en Google Lighthouse en móvil y escritorio",
      "Base tecnológica escalable lista para crecer en nuevos mercados europeos",
    ],
  };

  const nextStepsByLocale: Record<Locale, string[]> = {
    pl: [
      "Pobierz niniejszy brief w formacie PDF lub Markdown do konsultacji wewnętrznej.",
      "Umów bezpłatną, 30-minutową konsultację techniczną z zespołem Ignitea.",
      "W ciągu 48h od rozmowy otrzymasz wiążącą ofertę stałocenową i dokładny harmonogram startu.",
    ],
    en: [
      "Export this brief as PDF or Markdown to share with internal stakeholders.",
      "Schedule a complimentary 30-minute technical discovery call with Ignitea.",
      "Receive a fixed-price proposal and confirmed kickoff date within 48 hours of our call.",
    ],
    de: [
      "Exportieren Sie dieses Briefing als PDF oder Markdown für die interne Abstimmung.",
      "Vereinbaren Sie ein kostenloses 30-minütiges Erstgespräch mit Ignitea.",
      "Innerhalb von 48 Stunden erhalten Sie ein verbindliches Festpreisangebot samt Starttermin.",
    ],
    es: [
      "Exporta este brief en PDF o Markdown para revisarlo con tu equipo directivo.",
      "Reserva una sesión técnica gratuita de 30 minutos con Ignitea.",
      "Recibe una propuesta cerrada con calendario definitivo en menos de 48 horas.",
    ],
  };

  return {
    referenceId,
    generatedAt,
    engine: "smart",
    companyName: company,
    contactName: contact,
    contactEmail: input.contactEmail.trim(),
    industryLabel,
    executiveSummary: executiveSummaryByLocale[locale],
    architectureStack,
    deliverables,
    aiModules,
    roadmap: roadmapByLocale[locale],
    investmentRange,
    estimatedWeeks,
    kpis: kpisByLocale[locale],
    nextSteps: nextStepsByLocale[locale],
  };
}

export function briefToMarkdown(
  brief: GeneratedBrief,
  labels: {
    documentTitle: string;
    preparedFor: string;
    preparedBy: string;
    referenceId: string;
    dateLabel: string;
    executiveSummary: string;
    recommendedArchitecture: string;
    scopeAndDeliverables: string;
    aiCapabilities: string;
    timelineRoadmap: string;
    investmentEstimate: string;
    kpisAndSuccess: string;
    nextSteps: string;
  },
  legalNotes?: { disclaimer: string; aiDisclosure?: string }
): string {
  const lines: string[] = [
    `# ${labels.documentTitle}`,
    "",
    `- **${labels.preparedFor}:** ${brief.companyName}${brief.contactName !== "—" ? ` (${brief.contactName})` : ""}`,
    `- **${labels.preparedBy}:** Ignitea (ignitea.pl)`,
    `- **${labels.referenceId}:** ${brief.referenceId}`,
    `- **${labels.dateLabel}:** ${brief.generatedAt}`,
    "",
    `## ${labels.executiveSummary}`,
    brief.executiveSummary,
    "",
    `## ${labels.recommendedArchitecture}`,
    ...brief.architectureStack.map((item) => `- ${item}`),
    "",
    `## ${labels.scopeAndDeliverables}`,
    ...brief.deliverables.map((item) => `- ${item}`),
    "",
    `## ${labels.aiCapabilities}`,
    ...brief.aiModules.map((item) => `- ${item}`),
    "",
    `## ${labels.timelineRoadmap} (${brief.estimatedWeeks})`,
    ...brief.roadmap.map((r) => `- **${r.phase}** (${r.duration}): ${r.focus}`),
    "",
    `## ${labels.investmentEstimate}`,
    `**${brief.investmentRange}**`,
    "",
    `## ${labels.kpisAndSuccess}`,
    ...brief.kpis.map((item) => `- ${item}`),
    "",
    `## ${labels.nextSteps}`,
    ...brief.nextSteps.map((item, idx) => `${idx + 1}. ${item}`),
    "",
    "---",
    ...(legalNotes
      ? [
          legalNotes.disclaimer,
          ...(brief.engine === "gemini-ai" && legalNotes.aiDisclosure
            ? [legalNotes.aiDisclosure]
            : []),
          "",
        ]
      : []),
    "Ignitea.pl · kontakt@ignitea.pl",
  ];

  return lines.join("\n");
}
