import type { Locale } from "@/lib/i18n";

export type PortfolioCategory = "webApp" | "website" | "ai";

export interface PortfolioItem {
  id: string;
  slug: string;
  category: PortfolioCategory;
  year: string;
  image: string;
  client: string;
  stack: string[];
  featured: boolean;
  locales: Record<
    Locale,
    {
      title: string;
      imageAlt: string;
      sector: string;
      summary: string;
      challenge: string;
      solution: string;
      timeline: string;
      metrics: Array<{ value: string; label: string }>;
    }
  >;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "nordbaltic-portal",
    slug: "nordbaltic-b2b-portal",
    category: "webApp",
    year: "2026",
    image: "/images/case-saas.jpg",
    client: "NordBaltic Logistics",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe B2B", "REST API"],
    featured: true,
    locales: {
      pl: {
        title: "Portal zamówień i śledzenia przesyłek B2B",
        imageAlt:
          "Interfejs dedykowanego portalu B2B do zamawiania i śledzenia przesyłek zaprojektowany przez Ignitea dla NordBaltic Logistics",
        sector: "Logistyka i spedycja międzynarodowa",
        summary:
          "Jedna aplikacja webowa zamiast 14 osobnych arkuszy Excela. Klienci sami wyceniają fracht i pobierają dokumenty CMR o dowolnej porze.",
        challenge:
          "Spedytorzy tracili ponad 20 godzin w tygodniu na odpisywanie na te same maile («gdzie jest moje auto?») i ręczne składanie wycen w arkuszach.",
        solution:
          "Zbudowaliśmy szybki portal B2B z osobnymi widokami dla klientów i spedytorów, kalkulatorem stawek na żywo oraz spięciem z ERP i fakturowaniem.",
        timeline: "7 tygodni",
        metrics: [
          { value: "-64%", label: "czasu na obsługę zapytań" },
          { value: "380+", label: "aktywnych firm B2B" },
          { value: "99.9%", label: "dostępności systemu" },
        ],
      },
      en: {
        title: "B2B Freight Ordering & Tracking Portal",
        imageAlt:
          "Bespoke B2B freight ordering and shipment tracking web application interface built by Ignitea for NordBaltic Logistics",
        sector: "International Logistics & Forwarding",
        summary:
          "A bespoke web application replacing 14 fragmented spreadsheets with a unified client portal featuring instant freight quotes and CMR document access.",
        challenge:
          "Dispatch teams spent over 20 hours per week manually replying to shipment status emails and assembling repetitive freight quotes.",
        solution:
          "We architected a fast B2B portal with role-based client access, a live rate calculator, and bidirectional ERP and invoicing integrations.",
        timeline: "7 weeks",
        metrics: [
          { value: "-64%", label: "inquiry handling time" },
          { value: "380+", label: "active B2B accounts" },
          { value: "99.9%", label: "platform uptime" },
        ],
      },
      de: {
        title: "B2B-Frachtbuchungs- und Tracking-Portal",
        imageAlt:
          "Benutzeroberfläche des B2B-Frachtbuchungs- und Sendungsverfolgungsportals von Ignitea für NordBaltic Logistics",
        sector: "Internationale Logistik & Spedition",
        summary:
          "Maßgeschneiderte Webanwendung, die 14 Excel-Tabellen durch ein zentrales Kundenportal mit sofortiger Frachtkalkulation und CMR-Dokumenten ersetzt.",
        challenge:
          "Das Dispositionsteam verlor über 20 Stunden pro Woche durch manuelle Statusrückfragen und wiederkehrende Angebotsberechnungen.",
        solution:
          "Wir entwickelten ein schnelles B2B-Portal mit Kundenrollen, Echtzeit-Tarifrechner sowie direkter ERP- und Rechnungsintegration.",
        timeline: "7 Wochen",
        metrics: [
          { value: "-64%", label: "Bearbeitungszeit" },
          { value: "380+", label: "aktive B2B-Kunden" },
          { value: "99,9%", label: "Verfügbarkeit" },
        ],
      },
      es: {
        title: "Portal B2B de Pedidos y Seguimiento Logístico",
        imageAlt:
          "Interfaz del portal web B2B de pedidos y seguimiento de envíos diseñado por Ignitea para NordBaltic Logistics",
        sector: "Logística Internacional y Transporte",
        summary:
          "Aplicación web a medida que sustituye 14 hojas de cálculo por un portal unificado con cotización instantánea de fletes y acceso a documentos CMR.",
        challenge:
          "El equipo de operaciones dedicaba más de 20 horas semanales a responder correos sobre estados de envío y preparar presupuestos repetitivos.",
        solution:
          "Diseñamos un portal B2B ágil con roles para clientes, calculadora de tarifas en tiempo real e integración directa con ERP y facturación.",
        timeline: "7 semanas",
        metrics: [
          { value: "-64%", label: "tiempo de gestión" },
          { value: "380+", label: "empresas B2B activas" },
          { value: "99,9%", label: "disponibilidad" },
        ],
      },
    },
  },
  {
    id: "solaris-ai-advisor",
    slug: "solaris-ai-quote-advisor",
    category: "ai",
    year: "2026",
    image: "/images/case-ai.jpg",
    client: "Solaris Energy Systems",
    stack: ["Gemini API", "Next.js", "RAG Vector Search", "HubSpot CRM"],
    featured: true,
    locales: {
      pl: {
        title: "Wirtualny doradca AI i kwalifikacja leadów 24/7",
        imageAlt:
          "Wizualizacja wirtualnego doradcy AI do kwalifikacji leadów B2B i kalkulacji ROI dla Solaris Energy Systems",
        sector: "OZE i instalacje przemysłowe dla firm",
        summary:
          "Asystent na stronie B2B, który sprawdza profil zużycia energii firmy, liczy wstępny zwrot z inwestycji i wrzuca gotowy brief prosto do HubSpota.",
        challenge:
          "Handlowcy tonęli w niekompletnych formularzach w stylu «proszę o wycenę fotowoltaiki», przez co na pierwszą konkretną rozmowę trzeba było czekać kilka dni.",
        solution:
          "Wdrożyliśmy doradcę opartego na bazie technicznej firmy (RAG), z gotowym briefem PDF do pobrania i automatycznym wpisem w CRM.",
        timeline: "5 tygodni",
        metrics: [
          { value: "+142%", label: "zakwalifikowanych leadów" },
          { value: "3 min", label: "do wstępnej wyceny" },
          { value: "4x", label: "szybsza reakcja sprzedaży" },
        ],
      },
      en: {
        title: "24/7 AI Proposal Advisor & Lead Qualification",
        imageAlt:
          "Interactive 24/7 AI proposal advisor and B2B lead qualification workflow designed by Ignitea for Solaris Energy Systems",
        sector: "Commercial Solar & Energy Systems",
        summary:
          "An interactive AI advisor on a B2B website that evaluates commercial energy profiles, generates an ROI brief, and syncs qualified leads into HubSpot.",
        challenge:
          "Sales engineers were overwhelmed by incomplete web inquiries, delaying meaningful discovery calls by several days.",
        solution:
          "We deployed a grounded RAG advisor connected to technical spec sheets, complete with downloadable PDF offer briefs and automated CRM enrichment.",
        timeline: "5 weeks",
        metrics: [
          { value: "+142%", label: "qualified B2B leads" },
          { value: "3 min", label: "to preliminary quote" },
          { value: "4x", label: "faster sales response" },
        ],
      },
      de: {
        title: "24/7 KI-Angebotsberater & Lead-Qualifizierung",
        imageAlt:
          "Interaktiver KI-Angebotsberater zur automatisierten B2B-Lead-Qualifizierung für Solaris Energy Systems von Ignitea",
        sector: "Gewerbliche Solarsysteme & Energie",
        summary:
          "Interaktiver KI-Berater auf der B2B-Website, der Verbrauchsprofile auswertet, ein ROI-Briefing erstellt und qualifizierte Kontakte an HubSpot übergibt.",
        challenge:
          "Vertriebsingenieure erhielten zahlreiche unvollständige Kontaktanfragen, was die Erstberatung um Tage verzögerte.",
        solution:
          "Wir implementierten einen dokumentenbasierten KI-Berater (RAG) mit sofortigem PDF-Angebotsbriefing und automatischer CRM-Anreicherung.",
        timeline: "5 Wochen",
        metrics: [
          { value: "+142%", label: "qualifizierte Leads" },
          { value: "3 Min.", label: "bis zur Erstkalkulation" },
          { value: "4x", label: "schnellere Reaktion" },
        ],
      },
      es: {
        title: "Asesor Virtual de IA y Cualificación de Leads 24/7",
        imageAlt:
          "Flujo de asesor virtual con IA para cualificación de leads B2B y reportes ROI creado por Ignitea para Solaris Energy Systems",
        sector: "Energía Solar y Sistemas Industriales",
        summary:
          "Asistente de IA en la web B2B que analiza el perfil energético de cada empresa, genera un brief de retorno y sincroniza los leads con HubSpot.",
        challenge:
          "El equipo comercial recibía decenas de formularios incompletos que retrasaban varios días la primera llamada productiva.",
        solution:
          "Implementamos un asesor con búsqueda documental (RAG) que genera un brief descargable en PDF y enriquece automáticamente el CRM.",
        timeline: "5 semanas",
        metrics: [
          { value: "+142%", label: "leads cualificados" },
          { value: "3 min", label: "para presupuesto inicial" },
          { value: "4x", label: "mayor velocidad comercial" },
        ],
      },
    },
  },
  {
    id: "atelier-vermeer",
    slug: "atelier-vermeer-editorial-site",
    category: "website",
    year: "2026",
    image: "/images/case-commerce.jpg",
    client: "Atelier Vermeer & Partners",
    stack: ["Next.js App Router", "Tailwind CSS", "i18n (4 Languages)", "Headless CMS"],
    featured: true,
    locales: {
      pl: {
        title: "Czterojęzyczna strona dla pracowni architektury",
        imageAlt:
          "Minimalistyczna, wielojęzyczna strona internetowa w stylu editorial zaprojektowana przez Ignitea dla pracowni Atelier Vermeer & Partners",
        sector: "Architektura i inwestycje premium",
        summary:
          "Czysta, szybka strona w czterech językach (PL, EN, DE, ES), która pokazuje komercyjne projekty pracowni bez czekania na ładowanie zdjęć (99/100 w Lighthouse).",
        challenge:
          "Poprzednia strona otwierała się ponad 6 sekund i przy przetargach w Niemczech czy Hiszpanii wyglądała po prostu słabiej niż same projekty pracowni.",
        solution:
          "Postawiliśmy na spokojny układ redakcyjny, dopracowaną typografię, osobne ścieżki językowe i lekkie pliki zdjęć z pełnym SEO technicznym.",
        timeline: "4 tygodnie",
        metrics: [
          { value: "99/100", label: "wynik szybkości" },
          { value: "+88%", label: "zapytań z zagranicy" },
          { value: "0.7s", label: "pierwszy widok strony" },
        ],
      },
      en: {
        title: "Four-Language Editorial Website for Architecture Studio",
        imageAlt:
          "Minimalist four-language editorial flagship website crafted by Ignitea for Atelier Vermeer & Partners",
        sector: "Architecture & Commercial Interiors",
        summary:
          "A minimalist multilingual flagship website (PL/EN/DE/ES) showcasing commercial developments with a 99/100 Lighthouse performance score.",
        challenge:
          "Their legacy site took over 6 seconds to load and failed to reflect studio caliber during competitive pitches in Germany and Spain.",
        solution:
          "We crafted an editorial typographic layout with seamless URL-based localization, crisp asset optimization, and structured SEO metadata.",
        timeline: "4 weeks",
        metrics: [
          { value: "99/100", label: "Performance score" },
          { value: "+88%", label: "international inquiries" },
          { value: "0.7s", label: "first contentful paint" },
        ],
      },
      de: {
        title: "Viersprachige Editorial-Website für Architekturbüro",
        imageAlt:
          "Minimalistische viersprachige Editorial-Website von Ignitea für das Architekturbüro Atelier Vermeer & Partners",
        sector: "Architektur & Gewerbeimmobilien",
        summary:
          "Minimalistische, viersprachige Markenwebsite (PL/EN/DE/ES) für gewerbliche Großprojekte mit 99/100 Punkten im Lighthouse-Performance-Test.",
        challenge:
          "Die alte Website lud über 6 Sekunden und spiegelte das Niveau des Studios bei Ausschreibungen in Deutschland und Spanien nicht wider.",
        solution:
          "Wir gestalteten ein redaktionelles Typografie-Konzept mit sauberer Mehrsprachigkeit, blitzschnellen Medien und technischem SEO.",
        timeline: "4 Wochen",
        metrics: [
          { value: "99/100", label: "Performance-Wert" },
          { value: "+88%", label: "internationale Anfragen" },
          { value: "0,7s", label: "Ladezeit (FCP)" },
        ],
      },
      es: {
        title: "Web Editorial en 4 Idiomas para Estudio de Arquitectura",
        imageAlt:
          "Sitio web editorial minimalista en cuatro idiomas desarrollado por Ignitea para Atelier Vermeer & Partners",
        sector: "Arquitectura e Interiorismo Comercial",
        summary:
          "Sitio corporativo minimalista en cuatro idiomas (PL/EN/DE/ES) para presentar proyectos comerciales con puntuación 99/100 en Lighthouse.",
        challenge:
          "Su web anterior tardaba más de 6 segundos en cargar y no transmitía la calidad del estudio en licitaciones en Alemania y España.",
        solution:
          "Diseñamos una experiencia editorial centrada en la tipografía, localización limpia por URL, optimización multimedia y SEO técnico.",
        timeline: "4 semanas",
        metrics: [
          { value: "99/100", label: "rendimiento Lighthouse" },
          { value: "+88%", label: "solicitudes internacionales" },
          { value: "0,7s", label: "primer renderizado" },
        ],
      },
    },
  },
  {
    id: "medcare-clinic-app",
    slug: "medcare-patient-scheduling-app",
    category: "webApp",
    year: "2025",
    image: "/images/case-saas.jpg",
    client: "MedCare Private Clinics",
    stack: ["Next.js", "TypeScript", "Prisma", "Twilio SMS", "Stripe"],
    featured: false,
    locales: {
      pl: {
        title: "Rezerwacja wizyt online i panel pacjenta",
        imageAlt:
          "Aplikacja webowa do rezerwacji wizyt lekarskich online i obsługi pacjenta stworzona dla sieci MedCare Private Clinics",
        sector: "Sieć klinik prywatnych",
        summary:
          "Wygodna aplikacja na telefon i komputer: pacjent umawia wizytę w 3 kliknięcia, dostaje SMS przed terminem i odbiera zalecenia lekarskie w panelu.",
        challenge:
          "Telefony w rejestracji dzwoniły bez przerwy, a prawie co piąta umówiona wizyta (19%) kończyła się pustym gabinetem bez odwołania.",
        solution:
          "Zaprojektowaliśmy prostą rezerwację z opcją przedpłaty, kalendarzem dla lekarzy i automatycznymi przypomnieniami SMS oraz e-mail.",
        timeline: "6 tygodni",
        metrics: [
          { value: "-52%", label: "nieodwołanych wizyt" },
          { value: "71%", label: "wizyt umawianych online" },
          { value: "4.9/5", label: "ocena od pacjentów" },
        ],
      },
      en: {
        title: "Clinic Booking & Patient Care Web Application",
        imageAlt:
          "Responsive clinic appointment booking and patient care web application engineered by Ignitea for MedCare Private Clinics",
        sector: "Private Healthcare Clinics",
        summary:
          "A responsive web app featuring 3-step appointment scheduling, automated SMS reminders, and secure post-visit summaries.",
        challenge:
          "Phone reception was constantly bottlenecked and monthly no-show rates had climbed to 19%.",
        solution:
          "We engineered a streamlined online booking flow with deposits, practitioner dashboards, and automated SMS/email confirmations.",
        timeline: "6 weeks",
        metrics: [
          { value: "-52%", label: "no-show reduction" },
          { value: "71%", label: "online bookings" },
          { value: "4.9/5", label: "patient satisfaction" },
        ],
      },
      de: {
        title: "Web-App für Terminbuchung & Patientenportal",
        imageAlt:
          "Webanwendung für Online-Terminbuchung und Patientenportal entwickelt von Ignitea für MedCare Private Clinics",
        sector: "Private Fachkliniken",
        summary:
          "Responsive Webanwendung mit 3-Klick-Terminbuchung, automatischen SMS-Erinnerungen und sicherem Befundportal.",
        challenge:
          "Die Telefonrezeption war dauerhaft überlastet und die Ausfallquote lag bei 19 % pro Monat.",
        solution:
          "Wir entwickelten einen klaren Online-Buchungsprozess mit Anzahlung, Arztkalender und automatischen Terminerinnerungen.",
        timeline: "6 Wochen",
        metrics: [
          { value: "-52%", label: "weniger Terminausfälle" },
          { value: "71%", label: "Online-Buchungen" },
          { value: "4,9/5", label: "Patientenbewertung" },
        ],
      },
      es: {
        title: "Aplicación Web de Reservas y Portal del Paciente",
        imageAlt:
          "Aplicación web de reserva de citas médicas y portal del paciente creada por Ignitea para MedCare Private Clinics",
        sector: "Red de Clínicas Privadas",
        summary:
          "Aplicación responsiva con reserva en 3 pasos, recordatorios automáticos por SMS y entrega segura de recomendaciones médicas.",
        challenge:
          "La recepción telefónica estaba saturada y las ausencias sin aviso alcanzaban el 19% mensual.",
        solution:
          "Construimos una reserva intuitiva con pago previo opcional, agenda médica y recordatorios automatizados por SMS y correo.",
        timeline: "6 semanas",
        metrics: [
          { value: "-52%", label: "menos ausencias" },
          { value: "71%", label: "reservas online" },
          { value: "4,9/5", label: "valoración media" },
        ],
      },
    },
  },
  {
    id: "kancelaria-rag",
    slug: "lexbridge-internal-ai-knowledge",
    category: "ai",
    year: "2025",
    image: "/images/case-ai.jpg",
    client: "LexBridge Advisory",
    stack: ["Gemini API", "Vector DB", "Next.js", "SSO Auth", "PDF Parser"],
    featured: false,
    locales: {
      pl: {
        title: "Prywatna wyszukiwarka wiedzy AI (RAG) dla doradców",
        imageAlt:
          "Bezpieczny asystent wiedzy AI z wyszukiwaniem semantycznym RAG i cytowaniami źródeł dla LexBridge Advisory",
        sector: "Doradztwo podatkowe i prawne",
        summary:
          "Zamknięta wyszukiwarka AI przeszukująca 12 000 wewnętrznych opinii i wzorów umów. Każda odpowiedź ma dokładny link do strony dokumentu.",
        challenge:
          "Młodsi konsultanci potrafili spędzić pół dnia na szukaniu dawnych interpretacji w dziesiątkach zagnieżdżonych folderów na dysku sieciowym.",
        solution:
          "Wdrożyliśmy prywatny system RAG z kontrolą dostępu, indeksowaniem PDF i DOCX oraz obowiązkowym wskazaniem źródła przy każdej odpowiedzi.",
        timeline: "5 tygodni",
        metrics: [
          { value: "6h/tyg.", label: "odzyskane na osobę" },
          { value: "12k+", label: "zaindeksowanych plików" },
          { value: "100%", label: "odpowiedzi ze źródłem" },
        ],
      },
      en: {
        title: "Private AI Knowledge Assistant (RAG) for Advisors",
        imageAlt:
          "Private RAG semantic knowledge search platform with source citations built by Ignitea for LexBridge Advisory",
        sector: "Tax & Legal Advisory",
        summary:
          "A secure semantic search assistant indexing 12,000 internal memos and contract templates with exact page-level citations.",
        challenge:
          "Associates spent hours hunting for prior rulings across nested shared folders before drafting client advice.",
        solution:
          "We built an access-controlled RAG workspace ingesting PDF/DOCX archives with verifiable source references on every answer.",
        timeline: "5 weeks",
        metrics: [
          { value: "6h/wk", label: "saved per advisor" },
          { value: "12k+", label: "indexed documents" },
          { value: "100%", label: "source citation rate" },
        ],
      },
      de: {
        title: "Privater KI-Wissensassistent (RAG) für Kanzleien",
        imageAlt:
          "Geschützter KI-Wissensassistent mit semantischer RAG-Suche und Quellenbelegen für LexBridge Advisory",
        sector: "Steuer- & Rechtsberatung",
        summary:
          "Sichere semantische Suche über 12.000 interne Gutachten und Vertragsvorlagen inklusive exakter Seitenangaben.",
        challenge:
          "Berater verloren wöchentlich Stunden bei der Suche nach früheren Stellungnahmen in verschachtelten Netzlaufwerken.",
        solution:
          "Wir entwickelten eine geschützte RAG-Plattform mit Rechteverwaltung, PDF/DOCX-Indexierung und nachprüfbaren Quellenbelegen.",
        timeline: "5 Wochen",
        metrics: [
          { value: "6 Std./Wo.", label: "Zeitersparnis je Berater" },
          { value: "12k+", label: "indexierte Dokumente" },
          { value: "100%", label: "Quellenangaben" },
        ],
      },
      es: {
        title: "Asistente Privado de Conocimiento IA (RAG)",
        imageAlt:
          "Asistente privado de búsqueda semántica con IA (RAG) y citas verificables diseñado por Ignitea para LexBridge Advisory",
        sector: "Asesoría Fiscal y Legal",
        summary:
          "Buscador semántico seguro sobre 12.000 informes internos y plantillas contractuales con citas exactas de cada página.",
        challenge:
          "Los consultores invertían horas buscando criterios previos en carpetas compartidas antes de redactar recomendaciones.",
        solution:
          "Desplegamos un entorno RAG privado con control de accesos, indexado PDF/DOCX y referencias verificables en cada respuesta.",
        timeline: "5 semanas",
        metrics: [
          { value: "6h/sem.", label: "ahorradas por asesor" },
          { value: "12k+", label: "documentos indexados" },
          { value: "100%", label: "respuestas con cita" },
        ],
      },
    },
  },
  {
    id: "krono-industrial",
    slug: "krono-industrial-export-site",
    category: "website",
    year: "2025",
    image: "/images/case-commerce.jpg",
    client: "Krono Precision Components",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Interactive Spec Finder"],
    featured: false,
    locales: {
      pl: {
        title: "Strona eksportowa z interaktywnym katalogiem CNC",
        imageAlt:
          "Wielojęzyczna strona eksportowa B2B z interaktywnym katalogiem części CNC i formularzem RFQ dla Krono Precision Components",
        sector: "Produkcja precyzyjna i eksport do DACH",
        summary:
          "Przejrzysta strona ofertowa dla producenta części CNC z filtrowaniem parametrów technicznych i szybkim formularzem zapytania ofertowego (RFQ).",
        challenge:
          "Kupcy z Niemiec nie mogli znaleźć na starej stronie dokładnych tolerancji i kart technicznych, więc szli do większej konkurencji.",
        solution:
          "Zaprojektowaliśmy konkretną, techniczną stronę po polsku, angielsku i niemiecku z szybkim filtrem części i kartami PDF do pobrania.",
        timeline: "4 tygodnie",
        metrics: [
          { value: "+115%", label: "zapytań ofertowych RFQ" },
          { value: "3 rynki", label: "PL / DE / EN" },
          { value: "2.1x", label: "dłuższy czas na stronie" },
        ],
      },
      en: {
        title: "Export Website with Interactive B2B Spec Catalog",
        imageAlt:
          "Multilingual B2B export website with parametric CNC component catalog and RFQ workflow for Krono Precision Components",
        sector: "Precision Manufacturing & DACH Export",
        summary:
          "A crisp product-discovery website for a CNC manufacturer featuring parametric spec filters and streamlined RFQ submission.",
        challenge:
          "German buyers struggled to verify technical tolerances online and defaulted to larger incumbent suppliers.",
        solution:
          "We delivered a refined trilingual (PL/EN/DE) catalog website with instant parametric search and downloadable spec sheets.",
        timeline: "4 weeks",
        metrics: [
          { value: "+115%", label: "RFQ inquiries" },
          { value: "3 markets", label: "PL / DE / EN" },
          { value: "2.1x", label: "session engagement" },
        ],
      },
      de: {
        title: "Export-Website mit interaktivem B2B-Katalog",
        imageAlt:
          "Dreisprachige B2B-Export-Website mit interaktivem CNC-Produktkatalog und RFQ-Anfrage für Krono Precision Components",
        sector: "Präzisionsfertigung & DACH-Export",
        summary:
          "Klare Produktplattform für einen CNC-Fertiger mit technischer Filterung und direkter Angebotsanfrage (RFQ).",
        challenge:
          "Einkäufer aus dem DACH-Raum fanden online kaum technische Datenblätter und wichen auf Großanbieter aus.",
        solution:
          "Wir gestalteten eine präzise dreisprachige Website (PL/EN/DE) mit blitzschneller Parametersuche und PDF-Datenblättern.",
        timeline: "4 Wochen",
        metrics: [
          { value: "+115%", label: "RFQ-Anfragen" },
          { value: "3 Märkte", label: "PL / DE / EN" },
          { value: "2,1x", label: "Verweildauer" },
        ],
      },
      es: {
        title: "Sitio de Exportación con Catálogo Técnico B2B",
        imageAlt:
          "Web multilingüe de exportación con catálogo técnico interactivo de piezas CNC para Krono Precision Components",
        sector: "Fabricación de Precisión y Exportación",
        summary:
          "Plataforma comercial para un fabricante CNC con filtros paramétricos de especificaciones y solicitud rápida de presupuesto (RFQ).",
        challenge:
          "Los compradores europeos no encontraban tolerancias técnicas online y optaban por competidores de mayor tamaño.",
        solution:
          "Creamos una web editorial multilingüe con buscador técnico instantáneo y fichas descargables en PDF.",
        timeline: "4 semanas",
        metrics: [
          { value: "+115%", label: "solicitudes RFQ" },
          { value: "3 mercados", label: "PL / DE / EN" },
          { value: "2,1x", label: "tiempo en página" },
        ],
      },
    },
  },
];
