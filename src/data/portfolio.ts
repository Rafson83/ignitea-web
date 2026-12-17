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
        sector: "Logistyka i spedycja międzynarodowa",
        summary:
          "Dedykowana aplikacja webowa zastępująca 14 arkuszy Excel jednym panelem klienta z automatyczną wyceną frachtu i podglądem dokumentów CMR.",
        challenge:
          "Zespół spedycyjny tracił ponad 20 godzin tygodniowo na ręczne odpowiadanie na maile o status ładunków i tworzenie powtarzalnych wycen w arkuszach.",
        solution:
          "Zaprojektowaliśmy szybki portal B2B z rolami dla klientów i spedytorów, kalkulatorem stawek w czasie rzeczywistym oraz integracją z systemem ERP i fakturowaniem.",
        timeline: "7 tygodni",
        metrics: [
          { value: "-64%", label: "czasu obsługi zapytań" },
          { value: "380+", label: "aktywnych firm B2B" },
          { value: "99.9%", label: "dostępności platformy" },
        ],
      },
      en: {
        title: "B2B Freight Ordering & Tracking Portal",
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
        title: "Wirtualny Doradca AI i Kwalifikacja Leadów 24/7",
        sector: "OZE i instalacje przemysłowe dla firm",
        summary:
          "Inteligentny asystent na stronie B2B, który analizuje profil zużycia energii firmy, generuje wstępny raport ROI i zapisuje zakwalifikowany brief w HubSpot.",
        challenge:
          "Handlowcy otrzymywali dziesiątki niekompletnych zapytań z formularza kontaktowego, przez co pierwsza sensowna rozmowa trwała zbyt długo.",
        solution:
          "Wdrożyliśmy wirtualnego doradcę opartego o bazę wiedzy technicznej firmy (RAG) z automatycznym eksportem briefu ofertowego PDF i synchronizacją CRM.",
        timeline: "5 tygodni",
        metrics: [
          { value: "+142%", label: "zakwalifikowanych leadów" },
          { value: "3 min", label: "do wstępnej wyceny" },
          { value: "4x", label: "szybszy czas reakcji" },
        ],
      },
      en: {
        title: "24/7 AI Proposal Advisor & Lead Qualification",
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
        title: "Wielojęzyczna strona editorial dla pracowni architektury",
        sector: "Architektura i inwestycje premium",
        summary:
          "Minimalistyczna, czterojęzyczna strona wizerunkowa (PL/EN/DE/ES) prezentująca portfolio realizacji komercyjnych z wynikiem 99/100 w Lighthouse.",
        challenge:
          "Dotychczasowa strona ładowała się ponad 6 sekund i nie oddawała klasy projektów pracowni podczas przetargów w Niemczech i Hiszpanii.",
        solution:
          "Stworzyliśmy architekturę editorial z naciskiem na typografię, błyskawiczne przełączanie języków, zoptymalizowane media i techniczne SEO.",
        timeline: "4 tygodnie",
        metrics: [
          { value: "99/100", label: "wynik Performance" },
          { value: "+88%", label: "zapytań zagranicznych" },
          { value: "0.7s", label: "czas pierwszego renderu" },
        ],
      },
      en: {
        title: "Four-Language Editorial Website for Architecture Studio",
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
        title: "Aplikacja rezerwacji wizyt i panel pacjenta",
        sector: "Sieć klinik prywatnych",
        summary:
          "Responsywna aplikacja webowa z rezerwacją online, automatycznymi przypomnieniami SMS i bezpiecznym udostępnianiem zaleceń po wizycie.",
        challenge:
          "Rejestracja telefoniczna była przeciążona, a odsetek nieodwołanych wizyt sięgał 19% miesięcznie.",
        solution:
          "Zbudowaliśmy intuicyjną rezerwację w 3 kliknięciach z przedpłatami online, panelem lekarza oraz automatycznymi przypomnieniami SMS/e-mail.",
        timeline: "6 tygodni",
        metrics: [
          { value: "-52%", label: "nieodwołanych wizyt" },
          { value: "71%", label: "rezerwacji online" },
          { value: "4.9/5", label: "ocena pacjentów" },
        ],
      },
      en: {
        title: "Clinic Booking & Patient Care Web Application",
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
        title: "Prywatny asystent wiedzy AI (RAG) dla doradców",
        sector: "Doradztwo podatkowe i prawne",
        summary:
          "Bezpieczna wyszukiwarka semantyczna przeszukująca 12 000 wewnętrznych opinii i wzorów umów z dokładnymi cytowaniami źródła.",
        challenge:
          "Młodsi konsultanci spędzali godziny na szukaniu wcześniejszych interpretacji w rozproszonych folderach na dysku sieciowym.",
        solution:
          "Wdrożyliśmy zamknięty system RAG z kontrolą uprawnień, indeksacją PDF/DOCX oraz precyzyjnymi odnośnikami do stron dokumentów.",
        timeline: "5 tygodni",
        metrics: [
          { value: "6h/tyg.", label: "oszczędności na osobę" },
          { value: "12k+", label: "zaindeksowanych dokumentów" },
          { value: "100%", label: "cytowań źródłowych" },
        ],
      },
      en: {
        title: "Private AI Knowledge Assistant (RAG) for Advisors",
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
        title: "Strona eksportowa z interaktywnym katalogiem B2B",
        sector: "Produkcja precyzyjna i eksport do DACH",
        summary:
          "Nowoczesna platforma ofertowa dla producenta części CNC z filtrowaniem parametrów technicznych i szybkim formularzem RFQ.",
        challenge:
          "Klienci z Niemiec nie mogli znaleźć specyfikacji technicznych online i rezygnowali na rzecz większych dostawców.",
        solution:
          "Zaprojektowaliśmy czystą, inżynieryjną stronę w językach PL/EN/DE z błyskawicznym wyszukiwaniem komponentów i kartami PDF.",
        timeline: "4 tygodnie",
        metrics: [
          { value: "+115%", label: "zapytań ofertowych RFQ" },
          { value: "3 rynki", label: "PL / DE / EN" },
          { value: "2.1x", label: "czas na stronie" },
        ],
      },
      en: {
        title: "Export Website with Interactive B2B Spec Catalog",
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
