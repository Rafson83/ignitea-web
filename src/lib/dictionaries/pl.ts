import type { Dictionary } from "./types";

export const pl: Dictionary = {
  meta: {
    title: "Ignitea — Aplikacje webowe i praktyczne AI dla MŚP",
    description:
      "Jedna dobra iskra wystarczy, żeby firma ruszyła z miejsca. W Ignitea budujemy aplikacje webowe i wdrażamy AI, które naprawdę odciąża ludzi w małych i średnich firmach.",
    portfolioTitle: "Portfolio — Ignitea.pl",
    blogTitle: "Blog — Ignitea.pl",
    advisorTitle: "Wirtualny Doradca i Generator Briefu — Ignitea.pl",
    privacyTitle: "Polityka prywatności — Ignitea.pl",
  },
  nav: {
    idea: "Idea",
    offer: "Co budujemy",
    process: "Jak pracujemy",
    portfolio: "Portfolio",
    blog: "Blog",
    advisor: "Doradca AI",
    contact: "Kontakt",
    cta: "Porozmawiajmy o projekcie",
    menuOpen: "Otwórz menu",
    menuClose: "Zamknij menu",
  },
  hero: {
    eyebrow: "APLIKACJE WEBOWE I PRAKTYCZNE AI",
    titlePart1: "Wystarczy jedna iskra, ",
    titleHighlight: "żeby Twoja firma złapała drugi oddech.",
    subtitle:
      "W Ignitea tworzymy aplikacje webowe i automatyzacje AI, które zabierają z rąk zespołu żmudną, powtarzalną robotę. Koniec z gubieniem zapytań i siedzeniem po godzinach w arkuszach.",
    primaryCta: "Umów bezpłatną rozmowę",
    secondaryCta: "Zobacz, jak działamy",
    advisorQuickLink: "Albo wyklikaj brief ofertowy w 3 minuty",
    flow: {
      panelTitle: "IGNITEA FLOW · PODGLĄD AUTOMATYZACJI",
      liveBadge: "NA ŻYWO",
      replayButton: "Puść jeszcze raz",
      scenarios: [
        {
          id: "quote",
          tabLabel: "Wycena B2B",
          step1Title: "Zapytanie klienta",
          step1Meta: "Strona WWW · 09:14",
          step1Text:
            "„Potrzebujemy panelu zamówień B2B dla 40 stałych odbiorców i automatycznego wystawiania ofert w PDF.”",
          step2Title: "Analiza AI",
          step2Meta: "1,4 s · Dobór zakresu i modułów",
          step2Tags: ["Aplikacja webowa", "Integracja CRM", "Generator PDF"],
          step3Title: "Wycena i termin w kalendarzu",
          step3Meta: "Brief wysłany + wpis w CRM",
          step3Result: "Brief #IGN-2026-48 · Czas: 4–6 tyg.",
          step3Slot: "Rozmowa potwierdzona: Czwartek, 10:30",
        },
        {
          id: "support",
          tabLabel: "Asystent 24/7",
          step1Title: "Zapytanie klienta",
          step1Meta: "WhatsApp / Czat · 21:42",
          step1Text:
            "„Czy robicie transport chłodniczy do Niemiec i ile idzie jedna paleta?”",
          step2Title: "Analiza AI",
          step2Meta: "0,9 s · Baza cenników i stref (RAG)",
          step2Tags: ["Strefa DE", "Cennik 2026", "Język PL/DE"],
          step3Title: "Odpowiedź i wycena dla klienta",
          step3Meta: "Wysłano szacunek trasy",
          step3Result: "Wycena u klienta · Priorytet leadu: 92/100",
          step3Slot: "Telefon handlowca: Jutro, 09:00",
        },
        {
          id: "crm",
          tabLabel: "CRM i oferty",
          step1Title: "Zapytanie klienta",
          step1Meta: "Formularz + e-mail · 14:05",
          step1Text:
            "„W załączniku przesyłam specyfikację przetargową (PDF, 18 stron). Proszę o wstępny harmonogram.”",
          step2Title: "Analiza AI",
          step2Meta: "2,1 s · Wyciągnięcie wymagań z PDF",
          step2Tags: ["12 wymagań", "Wykryte ryzyka", "Zadania w CRM"],
          step3Title: "Szkic oferty gotowy do akceptacji",
          step3Meta: "Zapisano w CRM i wysłano powiadomienie",
          step3Result: "Oszczędność: ok. 2,5 godz. ręcznej pracy",
          step3Slot: "Przegląd z zespołem: Piątek, 11:00",
        },
      ],
    },
  },
  idea: {
    eyebrow: "IDEA / DLACZEGO IGNITEA",
    title: "Technologia ma sens dopiero wtedy, kiedy ułatwia ludziom dzień",
    story:
      "Nazwa Ignitea wzięła się z łacińskiego „ignis” (ogień) i angielskiego „ignite” (zapalać). Nie zarzucamy Cię żargonem ani bajerami, których nikt w firmie potem nie używa. Budujemy proste narzędzia, które pasują do tego, jak Twój zespół już pracuje.",
    values: [
      {
        number: "01",
        title: "Narzędzie do pracy, nie gadżet",
        description:
          "Każde wdrożenie ma jeden cel: oddać Ci kilka godzin w tygodniu albo przyprowadzić więcej dobrze opisanych zapytań.",
      },
      {
        number: "02",
        title: "Porządek zamiast gaszenia pożarów",
        description:
          "Spinamy ścieżkę klienta i przepływ informacji w jedną całość, żeby nic nie ginęło między skrzynką, telefonem a Excelem.",
      },
      {
        number: "03",
        title: "Pełna kontrola bez działu IT",
        description:
          "Dostajesz czytelny panel, w którym samodzielnie zmienisz treść, ceny czy ustawienia, bez proszenia programisty o każdą drobnostkę.",
      },
    ],
  },
  offer: {
    eyebrow: "CO BUDUJEMY",
    title: "Oprogramowanie i AI uszyte na miarę małej lub średniej firmy",
    subtitle:
      "Projektujemy aplikacje webowe i dopinamy do nich automatyzacje tam, gdzie ręczna praca najbardziej hamuje sprzedaż albo codzienną obsługę.",
    cards: [
      {
        badge: "CORE · APLIKACJE I STRONY",
        title: "Interaktywne aplikacje webowe",
        description:
          "Dedykowane panele klienta, kalkulatory wycen i strony internetowe, które od pierwszej minuty pracują na sprzedaż, zamiast być tylko ładną wizytówką.",
        bullets: [
          "Kalkulatory ofertowe, konfiguratory i portale samoobsługowe B2B",
          "Szybkie strony wielojęzyczne (PL, EN, DE, ES) gotowe pod Google",
          "Proste panele administracyjne, w których łatwo się połapać",
        ],
        featured: true,
      },
      {
        badge: "AI · OBSŁUGA 24/7",
        title: "Asystenci i chatboty AI",
        description:
          "Pierwsza linia kontaktu na stronie, WhatsAppie i Messengerze. Asystent odpowiada na pytania z cennika, wylicza wstępne widełki i umawia rozmowę, nawet w sobotę wieczorem.",
        bullets: [
          "Odpowiedzi oparte wyłącznie na Twoich cennikach i dokumentach (RAG)",
          "Wstępna weryfikacja zapytań i zebranie konkretów przed telefonem handlowca",
        ],
      },
      {
        badge: "OPERACJE · INTEGRACJE",
        title: "Automatyzacja procesów i CRM",
        description:
          "Łączymy formularze, skrzynkę mailową, kalendarz i CRM w jeden spokojny system, który działa w tle.",
        bullets: [
          "Automatyczne streszczenia długich maili, tagowanie i pilnowanie terminów",
          "Koniec z przeklejaniem tych samych danych między arkuszami a fakturami",
        ],
      },
    ],
    calculator: {
      eyebrow: "POLICZ TO NA SWOICH LICZBACH",
      title: "Sprawdź, ile godzin w tygodniu ucieka na ręczną obsługę",
      subtitle:
        "Wybierz proces i przesuń suwaki pod skalę swojej firmy. Zobaczysz uczciwy szacunek czasu, który da się odzyskać dzięki automatyzacji.",
      processes: [
        { id: "quotes", label: "Wyceny i briefy", automationRatio: 0.72 },
        { id: "inquiries", label: "Obsługa zapytań", automationRatio: 0.68 },
        { id: "crm", label: "CRM i raportowanie", automationRatio: 0.78 },
      ],
      weeklyInquiriesLabel: "Ile takich spraw lub zapytań wpada tygodniowo",
      minutesPerTaskLabel: "Ile minut zajmuje ręczne ogarnięcie jednej sprawy",
      hoursSavedWeekLabel: "Odzyskane godziny / tydzień",
      hoursSavedYearLabel: "Odzyskane godziny / rok",
      workdaysSavedLabel: "Pełne dni robocze zaoszczędzone w roku",
      ctaLabel: "Wygeneruj brief dla tego procesu",
    },
  },
  process: {
    eyebrow: "JAK PRACUJEMY",
    title: "Cztery proste kroki od pierwszej rozmowy do gotowego narzędzia",
    subtitle:
      "Nie piszemy stustronicowych specyfikacji do szuflady. Rozmawiamy z ludźmi, którzy będą używać systemu, i szybko pokazujemy działający ekran.",
    steps: [
      {
        step: "01",
        title: "Rozmowa i diagnoza",
        description:
          "Wspólnie szukamy jednego miejsca, w którym dziś ucieka najwięcej czasu, nerwów albo gotowych klientów.",
      },
      {
        step: "02",
        title: "Prototyp w kilka dni",
        description:
          "Zamiast slajdów szybko dostajesz klikalny model. Widzisz, jak narzędzie działa, zanim wydasz budżet na całość.",
      },
      {
        step: "03",
        title: "Wdrożenie na żywych danych",
        description:
          "Dopinamy integracje z Twoimi narzędziami i testujemy wszystko na prawdziwych zapytaniach oraz dokumentach.",
      },
      {
        step: "04",
        title: "Szkolenie i spokojny rozwój",
        description:
          "Uczymy zespół obsługi krok po kroku. A gdy firma urośnie, dokładamy kolejne klocki bez stawiania wszystkiego od zera.",
      },
    ],
  },
  advisorBanner: {
    eyebrow: "WIRTUALNY DORADCA IGNITEA",
    title: "Chcesz poznać wstępny plan i widełki budżetu w 3 minuty?",
    description:
      "Przejdź przez 4 krótkie ekrany w naszym Wirtualnym Doradcy. Od razu dostaniesz uporządkowany brief ofertowy, który możesz zapisać w PDF, skopiować w Markdownie albo podesłać nam do wyceny.",
    highlights: [
      "Realistyczne widełki budżetu i harmonogram prac",
      "Konkretna propozycja aplikacji oraz modułów AI",
      "Gotowy dokument PDF do wydruku lub pokazania wspólnikom",
    ],
    cta: "Uruchom Wirtualnego Doradcę",
    badge: "BEZPŁATNIE · BEZ REJESTRACJI · OK. 3 MIN",
  },
  portfolioSection: {
    eyebrow: "PORTFOLIO",
    title: "Wybrane projekty dla małych i średnich firm",
    subtitle:
      "Prawdziwe problemy, konkretne wdrożenia i liczby po starcie. Bez lania wody.",
    viewAll: "Zobacz wszystkie realizacje",
    allCategory: "Wszystkie",
    categories: {
      webApp: "Aplikacje webowe",
      website: "Strony WWW",
      ai: "Automatyzacja AI",
    },
    readCaseStudy: "Zobacz szczegóły",
    closeModal: "Zamknij",
    challengeLabel: "Z czym przyszedł klient",
    solutionLabel: "Co zbudowaliśmy",
    resultsLabel: "Co się zmieniło po wdrożeniu",
    stackLabel: "Technologia",
    clientLabel: "Klient / Branża",
    timelineLabel: "Czas realizacji",
    startSimilarCta: "Zrób brief dla podobnego projektu",
  },
  blogSection: {
    eyebrow: "BLOG I BAZA WIEDZY",
    title: "Konkretnie o stronach, aplikacjach i AI. Bez korpo-gadki",
    subtitle:
      "Krótkie teksty dla właścicieli i managerów MŚP, z których wyciągniesz pomysł do wdrożenia jeszcze w tym tygodniu.",
    viewAll: "Wszystkie artykuły",
    allCategory: "Wszystkie tematy",
    searchPlaceholder: "Szukaj artykułów...",
    readArticle: "Czytaj artykuł",
    backToBlog: "Wróć do bloga",
    minRead: "min czytania",
    keyTakeaways: "W skrócie",
    shareLink: "Kopiuj link",
    copiedLink: "Skopiowano link",
    noResults: "Nie znaleźliśmy artykułów dla tej frazy.",
    relatedTitle: "Może Cię też zainteresować",
    authorRole: "Zespół Ignitea.pl",
  },
  advisor: {
    eyebrow: "WIRTUALNY DORADCA OFERTOWY",
    title: "Wygeneruj gotowy brief projektowy dla swojej firmy",
    subtitle:
      "Odpowiedz na 4 zestawy krótkich pytań. Złożymy z tego czytelny dokument z zakresem, rekomendacją AI, orientacyjnym harmonogramem i widełkami kosztów.",
    modeSmart: "Silnik Strategiczny Ignitea (gotowy)",
    modeAi: "Wzbogacenie Gemini AI (aktywne)",
    modeAiHint:
      "Wyliczenia budżetu i harmonogramu działają natychmiastowo; przy aktywnym trybie AI podsumowanie jest dodatkowo dopasowywane przez model językowy. Wynik ma charakter wyłącznie szacunkowy.",
    steps: {
      business: "1. Twoja firma",
      scope: "2. Co budujemy",
      aiAndGoals: "3. AI i cele",
      logistics: "4. Termin i budżet",
      brief: "Gotowy brief",
    },
    fields: {
      companyName: "Nazwa firmy lub marki",
      companyPlaceholder: "np. NordBaltic Logistics Sp. z o.o.",
      contactName: "Imię i nazwisko",
      contactPlaceholder: "np. Anna Kowalska",
      contactEmail: "Adres e-mail (opcjonalnie do dokumentu)",
      emailPlaceholder: "anna@firma.pl",
      industry: "Branża",
      teamSize: "Wielkość zespołu",
      projectTypes: "Co chcesz zbudować lub usprawnić?",
      projectTypesHint: "Możesz zaznaczyć jedną albo kilka opcji.",
      aiFeatures: "Gdzie AI mogłoby Wam najbardziej pomóc?",
      aiFeaturesHint: "Zaznacz miejsca, w których zespół traci najwięcej czasu.",
      goals: "Jaki problem chcesz rozwiązać w pierwszej kolejności?",
      goalsPlaceholder:
        "np. Klienci piszą na maila i WhatsAppa, a przygotowanie jednej wyceny zajmuje nam dziś pół godziny...",
      timeline: "Kiedy chcesz wystartować?",
      budget: "Orientacyjny budżet",
      languagesCount: "Wersje językowe",
      existingUrl: "Obecna strona WWW (opcjonalnie)",
      existingUrlPlaceholder: "https://twojafirma.pl",
    },
    options: {
      industries: [
        { id: "b2b-services", label: "Usługi B2B i doradztwo" },
        { id: "ecommerce", label: "E-commerce i handel" },
        { id: "manufacturing", label: "Produkcja i przemysł" },
        { id: "healthcare", label: "Medycyna i kliniki" },
        { id: "real-estate", label: "Nieruchomości i architektura" },
        { id: "finance-legal", label: "Finanse i kancelarie prawne" },
        { id: "hospitality", label: "Turystyka i gastronomia" },
        { id: "other", label: "Inna branża MŚP" },
      ],
      teamSizes: [
        { id: "solo", label: "1–5 osób (mikrofirma)" },
        { id: "small", label: "6–25 osób (mała firma)" },
        { id: "medium", label: "26–100 osób (średnia firma)" },
        { id: "growth", label: "100+ osób (rosnąca firma)" },
      ],
      projectTypes: [
        {
          id: "corporate-site",
          label: "Strona internetowa, która sprzedaje usługi",
          desc: "Szybka, czysta strona z wygodnym CMS, SEO i jasną ścieżką do kontaktu.",
        },
        {
          id: "web-app",
          label: "Aplikacja webowa / Panel klienta",
          desc: "Dedykowany system, kalkulator wycen, konta użytkowników i baza danych.",
        },
        {
          id: "ecommerce-custom",
          label: "Platforma zamówień B2B / Konfigurator oferty",
          desc: "Indywidualne cenniki, wyceny online i płatności bez ręcznych maili.",
        },
        {
          id: "ai-integration",
          label: "Asystent AI i automatyzacja procesów",
          desc: "Obsługa zapytań 24/7, zbieranie briefów i wyszukiwanie w dokumentach (RAG).",
        },
        {
          id: "redesign-seo",
          label: "Przebudowa obecnej strony i uporządkowanie UX",
          desc: "Poprawa szybkości, czytelności oferty i liczby zapytań ze strony.",
        },
      ],
      aiFeatures: [
        {
          id: "lead-advisor",
          label: "Wirtualny doradca i kalkulator wycen 24/7",
          desc: "Wstępna wycena usług, zebranie konkretów od klienta i rezerwacja rozmowy.",
        },
        {
          id: "knowledge-rag",
          label: "Firmowy asystent wiedzy (RAG)",
          desc: "Konkretne odpowiedzi wyłącznie na podstawie Twoich cenników, katalogów i PDF-ów.",
        },
        {
          id: "crm-automation",
          label: "Automatyzacja CRM, maili i kalendarza",
          desc: "Streszczenia zapytań, tagowanie leadów i gotowe szkice odpowiedzi do akceptacji.",
        },
        {
          id: "multilingual-ai",
          label: "Wielojęzyczny asystent (PL / EN / DE / ES)",
          desc: "Sprawna obsługa klientów z zagranicy w ich własnym języku.",
        },
        {
          id: "analytics-ai",
          label: "Proste podsumowania i raporty AI",
          desc: "Tygodniowe streszczenie sprzedaży i zapytań bez przeklikiwania tabelek.",
        },
        {
          id: "none-yet",
          label: "Na razie bez AI (najpierw strona lub aplikacja)",
          desc: "Zbudujemy fundament tak, żeby łatwo dołożyć moduły AI później.",
        },
      ],
      timelines: [
        { id: "urgent", label: "Szybki start (3–5 tygodni)", hint: "Konkretne MVP i priorytetowy termin" },
        { id: "standard", label: "Spokojny standard (6–10 tygodni)", hint: "Dobry balans zakresu i tempa" },
        { id: "flexible", label: "Etapowo (3+ miesiące)", hint: "Wdrażanie krok po kroku" },
      ],
      budgets: [
        { id: "starter", label: "12 000 – 25 000 PLN" },
        { id: "growth", label: "25 000 – 55 000 PLN" },
        { id: "scale", label: "55 000 – 110 000 PLN" },
        { id: "enterprise", label: "Powyżej 110 000 PLN" },
        { id: "unsure", label: "Chcę zobaczyć rekomendację doradcy" },
      ],
      languagesCounts: [
        { id: "1", label: "1 język" },
        { id: "2", label: "2 języki (np. PL + EN)" },
        { id: "4", label: "3–4 języki (PL, EN, DE, ES)" },
      ],
    },
    actions: {
      next: "Dalej",
      back: "Wstecz",
      generate: "Wygeneruj brief ofertowy",
      generating: "Składam brief...",
      regenerate: "Przelicz jeszcze raz",
      enhanceWithAi: "Dopasuj analizę przez Gemini AI",
      copyMarkdown: "Kopiuj Markdown",
      copied: "Skopiowano!",
      downloadMd: "Pobierz .md",
      printPdf: "Drukuj / Zapisz PDF",
      sendBrief: "Wyślij brief do Ignitea",
      briefSent: "Mamy Twój brief! Odezwiemy się w ciągu jednego dnia roboczego.",
      reset: "Zacznij od nowa",
    },
    briefDoc: {
      documentTitle: "Brief ofertowy i plan wdrożenia",
      preparedFor: "Przygotowano dla",
      preparedBy: "Opracowanie",
      referenceId: "Numer referencyjny",
      dateLabel: "Data przygotowania",
      engineLabel: "Tryb analizy",
      executiveSummary: "Podsumowanie i nasza rekomendacja",
      recommendedArchitecture: "Proponowana technologia",
      scopeAndDeliverables: "Zakres prac i gotowe elementy do odbioru",
      aiCapabilities: "Moduły AI i automatyzacje",
      timelineRoadmap: "Proponowany harmonogram",
      investmentEstimate: "Orientacyjny budżet wdrożenia",
      investmentNote:
        "Te widełki pomagają ułożyć budżet jeszcze przed rozmową. Dokładną wycenę stałocenową przygotujemy po bezpłatnej, 30-minutowej konsultacji.",
      kpisAndSuccess: "Czego możesz się spodziewać po starcie",
      nextSteps: "Co dalej",
      emptyStateTitle: "Tu pojawi się Twój brief ofertowy",
      emptyStateBody:
        "Przejdź przez 4 krótkie kroki po lewej stronie. Od razu złożymy gotowy dokument do zapisu w PDF albo wysłania prosto do nas.",
      validationRequired: "Zaznacz przynajmniej jeden rodzaj projektu, żebyśmy mogli ułożyć brief.",
    },
  },
  contact: {
    eyebrow: "KONTAKT",
    title: "Pogadajmy o tym, co najbardziej męczy dziś Twój zespół",
    subtitle:
      "Napisz w kilku zdaniach, co zabiera najwięcej czasu albo jaką aplikację masz w głowie. Odpowiadamy po ludzku, bez sprzedażowego wciskania.",
    nameLabel: "Imię",
    namePlaceholder: "np. Marek",
    companyLabel: "Firma lub branża",
    companyPlaceholder: "np. Biuro rachunkowe / Produkcja mebli",
    contactChannelLabel: "E-mail albo telefon",
    contactChannelPlaceholder: "np. marek@firma.pl lub +48 600 000 000",
    messageLabel: "O co chodzi w projekcie?",
    messagePlaceholder:
      "Wystarczą 2–3 zdania: co chcesz usprawnić, zautomatyzować albo zbudować...",
    submit: "Umów bezpłatną rozmowę",
    successTitle: "Wiadomość dotarła",
    successBody:
      "Dzięki za kontakt! Przeczytamy Twój opis i wrócimy z propozycją krótkiej rozmowy najpóźniej następnego dnia roboczego.",
    directLabel: "Bezpośredni kontakt",
    locationValue: "Polska · Zdalnie w całej Europie (PL · EN · DE · ES)",
    responseTime: "Odpowiadamy w 1 dzień roboczy · Zero zobowiązań",
    errors: {
      nameRequired: "Wpisz proszę swoje imię.",
      companyRequired: "Podaj nazwę firmy albo branżę.",
      contactRequired: "Zostaw e-mail lub numer telefonu, żebyśmy mogli odpisać.",
      contactInvalid: "Sprawdź e-mail albo numer telefonu (minimum 7 cyfr).",
      messageRequired: "Napisz chociaż jedno zdanie o sprawie (min. 10 znaków).",
    },
  },
  footer: {
    tagline: "Uruchamiamy AI. Budujemy aplikacje, które pracują dla ludzi.",
    navigationTitle: "Na stronie",
    pagesTitle: "Zasoby",
    contactTitle: "Kontakt",
    rights: "Wszelkie prawa zastrzeżone.",
    privacy: "Polityka prywatności",
    languagesLabel: "Język",
  },
  privacy: {
    title: "Polityka prywatności — Ignitea.pl",
    updated: "Ostatnia aktualizacja: grudzień 2026",
    intro:
      "Szanujemy Twój czas i prywatność. Poniżej po ludzku wyjaśniamy, co robimy z danymi wpisanymi w formularzu kontaktowym oraz w Wirtualnym Doradcy na stronie Ignitea.pl.",
    sections: [
      {
        heading: "1. Kto odpowiada za Twoje dane",
        body: "Administratorem danych osobowych przekazywanych w serwisie Ignitea.pl jest agencja technologiczno-marketingowa Ignitea (kontakt@ignitea.pl).",
      },
      {
        heading: "2. Po co je zbieramy",
        body: "Dane z formularza kontaktowego (imię, firma lub branża, e-mail albo telefon oraz opis sprawy) służą wyłącznie do tego, żeby odpisać na Twoją wiadomość, przygotować wstępną wycenę lub umówić rozmowę.",
      },
      {
        heading: "3. Wirtualny Doradca i Twoje prawa",
        body: "To, co wpiszesz w Wirtualnym Doradcy, służy wyłącznie do wygenerowania briefu ofertowego. W każdej chwili możesz poprosić o wgląd w swoje dane, ich poprawę albo usunięcie. Wystarczy krótki mail na adres kontakt@ignitea.pl.",
      },
    ],
  },
};
