import type { Locale } from "./i18n";
import { COMPANY_LEGAL } from "./site-config";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  metaTitle: string;
  metaDescription: string;
  navLabel: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export function getPrivacyDocument(locale: Locale): LegalDocument {
  const c = COMPANY_LEGAL;

  if (locale === "pl") {
    return {
      metaTitle: "Polityka prywatności — Ignitea.pl",
      metaDescription:
        "Informacja o przetwarzaniu danych osobowych (RODO) oraz zasadach działania serwisu Ignitea.pl.",
      navLabel: "Polityka prywatności",
      title: "Polityka prywatności (RODO)",
      updated: "Ostatnia aktualizacja: grudzień 2026",
      intro:
        "Niniejsza Polityka prywatności określa zasady przetwarzania danych osobowych w serwisie Ignitea.pl zgodnie z Rozporządzeniem (UE) 2016/679 (RODO) oraz polskim Prawem komunikacji elektronicznej (PKE).",
      sections: [
        {
          heading: "1. Administrator danych osobowych",
          paragraphs: [
            `Administratorem Twoich danych osobowych jest ${c.legalName}, z siedzibą pod adresem: ${c.street}, ${c.postalCity}, ${c.countryPl}, NIP: ${c.nip}, KRS: ${c.krs}, REGON: ${c.regon}, wpisaną do rejestru przedsiębiorców prowadzonego przez ${c.registryCourt}, kapitał zakładowy: ${c.shareCapital}.`,
            `Kontakt w sprawach związanych z ochroną danych osobowych: ${c.email}.`,
          ],
        },
        {
          heading: "2. Cele, podstawy prawne i okres przetwarzania danych",
          paragraphs: [
            "a) Obsługa zapytań z formularza kontaktowego i korespondencji e-mail — na podstawie art. 6 ust. 1 lit. b RODO (podjęcie działań na żądanie osoby przed zawarciem umowy) oraz art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora polegający na komunikacji z potencjalnymi klientami). Dane przechowujemy przez czas trwania korespondencji, a następnie przez okres niezbędny do obrony przed ewentualnymi roszczeniami (nie dłużej niż 3 lata dla relacji B2B).",
            "b) Generowanie wstępnego briefu projektowego w Wirtualnym Doradcy — na podstawie art. 6 ust. 1 lit. b RODO. Prosimy o niepodawanie w polu opisu celów danych wrażliwych (szczególnych kategorii danych) ani poufnych tajemnic przedsiębiorstwa.",
            "c) Logi techniczne serwera i bezpieczeństwo (adres IP, znacznik czasu, ochrona przed nadużyciami/rate limiting) — na podstawie art. 6 ust. 1 lit. f RODO (zapewnienie bezpieczeństwa i ciągłości działania serwisu). Logi techniczne są przechowywane maksymalnie przez 30–90 dni.",
          ],
        },
        {
          heading: "3. Odbiorcy danych i transfer poza EOG (w tym usługi AI)",
          paragraphs: [
            "Twoje dane mogą być powierzane zaufanym podmiotom przetwarzającym (na podstawie umów powierzenia przetwarzania danych — DPA): dostawcy hostingu i infrastruktury sieciowej, dostawcy poczty elektronicznej oraz — w przypadku aktywnego modułu wzbogacania AI w Wirtualnym Doradcy — dostawcy modelu językowego (Google LLC / Google Ireland Limited w ramach płatnej usługi API z wyłączonym trenowaniem modeli na danych klientów). Imię, nazwisko oraz adres e-mail użytkownika nie są przekazywane do promptu AI.",
            "W związku z korzystaniem z infrastruktury dostawców chmurowych dane mogą być przekazywane poza Europejski Obszar Gospodarczy (EOG), w szczególności do USA. Transfer odbywa się wyłącznie na podstawie decyzji stwierdzającej odpowiedni stopień ochrony (EU-US Data Privacy Framework) lub Standardowych Klauzul Umownych (SCC) zatwierdzonych przez Komisję Europejską.",
          ],
        },
        {
          heading: "4. Pliki cookies i brak zewnętrznego śledzenia",
          paragraphs: [
            "Serwis Ignitea.pl nie stosuje reklamowych ani marketingowych plików cookies podmiotów trzecich (nie ładuje skryptów Google Analytics, Meta Pixel ani podobnych trackerów). Czcionki internetowe są serwowane lokalnie z serwera witryny, bez przekazywania adresu IP do zewnętrznych serwerów fontów.",
            "W przypadku wprowadzenia w przyszłości analityki lub plików cookies innych niż ściśle niezbędne, zostaną one uruchomione wyłącznie po uprzednim uzyskaniu wyraźnej, dobrowolnej zgody użytkownika.",
          ],
        },
        {
          heading: "5. Twoje prawa i dobrowolność podania danych",
          paragraphs: [
            "Przysługuje Ci prawo dostępu do treści swoich danych, ich sprostowania, usunięcia („prawo do bycia zapomnianym”), ograniczenia przetwarzania, przenoszenia danych oraz prawo wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie Administratora.",
            "Masz również prawo wniesienia skargi do organu nadzorczego — Prezesa Urzędu Ochrony Danych Osobowych (ul. Stanisława Moniuszki 1A, 00-014 Warszawa, uodo.gov.pl).",
            "Podanie danych w formularzach jest dobrowolne, lecz niezbędne do udzielenia odpowiedzi na zapytanie lub przygotowania wstępnej wyceny. Dane nie są wykorzystywane do zautomatyzowanego podejmowania decyzji wywołujących skutki prawne (art. 22 RODO).",
          ],
        },
      ],
    };
  }

  if (locale === "de") {
    return {
      metaTitle: "Datenschutzerklärung — Ignitea.pl",
      metaDescription:
        "Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO auf Ignitea.pl.",
      navLabel: "Datenschutz",
      title: "Datenschutzerklärung (DSGVO)",
      updated: "Stand: Dezember 2026",
      intro:
        "Diese Datenschutzerklärung informiert Sie gemäß Art. 13 DSGVO über Art, Umfang und Zweck der Verarbeitung personenbezogener Daten auf Ignitea.pl.",
      sections: [
        {
          heading: "1. Verantwortlicher",
          paragraphs: [
            `Verantwortlicher im Sinne der DSGVO ist ${c.legalName}, ${c.street}, ${c.postalCity}, ${c.countryDe}, USt-IdNr.: ${c.vatEu}, Handelsregister (KRS): ${c.krs}.`,
            `Datenschutz-Kontakt: ${c.email}.`,
          ],
        },
        {
          heading: "2. Zwecke, Rechtsgrundlagen und Speicherdauer",
          paragraphs: [
            "a) Kontaktanfragen (Formular / E-Mail): Verarbeitung zur Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO) sowie aufgrund unseres berechtigten Interesses an effizienter Kommunikation (Art. 6 Abs. 1 lit. f DSGVO). Speicherung bis zum Abschluss der Korrespondenz sowie im Rahmen gesetzlicher Aufbewahrungs- und Verjährungsfristen.",
            "b) Virtueller Berater (Projektbriefing): Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO. Bitte geben Sie im Freitextfeld keine besonderen Kategorien personenbezogener Daten oder streng vertrauliche Geschäftsgeheimnisse an.",
            "c) Server-Logfiles und Missbrauchsschutz (IP-Adresse, Zeitstempel, Rate Limiting): Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Systemsicherheit und Stabilität). Löschung erfolgt regelmäßig innerhalb von 30–90 Tagen.",
          ],
        },
        {
          heading: "3. Empfänger und Drittlandtransfer (inkl. KI-API)",
          paragraphs: [
            "Wir setzen sorgfältig ausgewählte Auftragsverarbeiter (Hosting, E-Mail-Provider sowie bei aktivem KI-Modus die geschäftliche API von Google Ireland Limited / Google LLC ohne Modelltraining auf Kundendaten) auf Basis von Auftragsverarbeitungsverträgen (AVV/DPA) ein. Name und E-Mail werden nicht an das KI-Prompt übermittelt.",
            "Soweit Daten in die USA übermittelt werden, erfolgt dies auf Basis des EU-US Data Privacy Framework oder der EU-Standardvertragsklauseln (SCC).",
          ],
        },
        {
          heading: "4. Cookies und lokal gehostete Schriftarten",
          paragraphs: [
            "Ignitea.pl verwendet derzeit keine Marketing- oder Tracking-Cookies Dritter. Alle Schriftarten werden lokal vom eigenen Server bereitgestellt (Self-Hosting); es findet keine Verbindung zu Google Fonts-Servern statt.",
          ],
        },
        {
          heading: "5. Ihre Rechte",
          paragraphs: [
            "Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch (Art. 21 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde (z. B. dem Präsidenten des polnischen UODO oder Ihrer lokalen Landesdatenschutzbehörde) zu.",
          ],
        },
      ],
    };
  }

  if (locale === "es") {
    return {
      metaTitle: "Política de privacidad — Ignitea.pl",
      metaDescription:
        "Información sobre el tratamiento de datos personales conforme al RGPD en Ignitea.pl.",
      navLabel: "Privacidad",
      title: "Política de privacidad (RGPD)",
      updated: "Última actualización: diciembre 2026",
      intro:
        "La presente Política de privacidad explica cómo tratamos tus datos personales en Ignitea.pl de acuerdo con el Reglamento (UE) 2016/679 (RGPD).",
      sections: [
        {
          heading: "1. Responsable del tratamiento",
          paragraphs: [
            `Responsable: ${c.legalName}, domicilio social en ${c.street}, ${c.postalCity}, ${c.countryEs}, NIF/IVA intracomunitario: ${c.vatEu}, registro mercantil (KRS): ${c.krs}.`,
            `Correo electrónico de contacto: ${c.email}.`,
          ],
        },
        {
          heading: "2. Finalidades, base jurídica y conservación",
          paragraphs: [
            "a) Consultas comerciales y correo electrónico: aplicación de medidas precontractuales a petición del interesado (art. 6.1.b RGPD) e interés legítimo en atender comunicaciones B2B (art. 6.1.f RGPD). Los datos se conservarán durante la gestión de la consulta y el plazo legal de prescripción de responsabilidades.",
            "b) Asesor Virtual de proyectos: art. 6.1.b RGPD. Por favor, evita introducir datos sensibles o secretos comerciales en los campos de texto libre.",
            "c) Registros técnicos del servidor y protección contra abusos (IP, rate limiting): interés legítimo en la seguridad informática (art. 6.1.f RGPD), conservados un máximo de 30 a 90 días.",
          ],
        },
        {
          heading: "3. Destinatarios y transferencias internacionales",
          paragraphs: [
            "Contamos con encargados del tratamiento sujetos a acuerdos DPA (alojamiento web, correo y, cuando el modo IA está activo, la API comercial de Google sin entrenamiento de modelos con datos del cliente). El nombre y el correo electrónico no se envían al prompt de IA.",
            "Cualquier transferencia fuera del EEE se realiza bajo el Marco de Privacidad de Datos UE-EE. UU. o Cláusulas Contractuales Tipo (SCC).",
          ],
        },
        {
          heading: "4. Cookies y fuentes locales",
          paragraphs: [
            "Ignitea.pl no utiliza cookies publicitarias ni rastreadores de terceros. Las tipografías se sirven localmente desde nuestro servidor.",
          ],
        },
        {
          heading: "5. Derechos de los interesados",
          paragraphs: [
            "Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición escribiendo a " +
              c.email +
              ". También tienes derecho a presentar una reclamación ante la autoridad de control competente (AEPD en España o UODO en Polonia).",
          ],
        },
      ],
    };
  }

  return {
    metaTitle: "Privacy Policy — Ignitea.pl",
    metaDescription: "GDPR privacy notice and data processing practices for Ignitea.pl.",
    navLabel: "Privacy Policy",
    title: "Privacy Policy (GDPR)",
    updated: "Last updated: December 2026",
    intro:
      "This Privacy Policy explains how personal data is processed on Ignitea.pl in accordance with Regulation (EU) 2016/679 (GDPR).",
    sections: [
      {
        heading: "1. Data Controller",
        paragraphs: [
          `The Data Controller is ${c.legalName}, registered at ${c.street}, ${c.postalCity}, ${c.countryEn}, Tax ID (NIP): ${c.nip}, EU VAT: ${c.vatEu}, Commercial Register (KRS): ${c.krs}.`,
          `Privacy contact: ${c.email}.`,
        ],
      },
      {
        heading: "2. Purposes, Legal Bases, and Retention",
        paragraphs: [
          "a) Contact inquiries and email correspondence: processed under Art. 6(1)(b) GDPR (pre-contractual steps at your request) and Art. 6(1)(f) GDPR (legitimate interest in B2B communication). Retained for the duration of correspondence and applicable limitation periods.",
          "b) Virtual Advisor brief generation: processed under Art. 6(1)(b) GDPR. Please do not enter sensitive personal data or confidential trade secrets into free-text fields.",
          "c) Server security logs and rate limiting (IP address, request timestamp): processed under Art. 6(1)(f) GDPR (service security and abuse prevention), retained for up to 30–90 days.",
        ],
      },
      {
        heading: "3. Processors and International Transfers (incl. AI API)",
        paragraphs: [
          "We rely on contracted data processors (hosting, email delivery, and — when AI enhancement is enabled — Google's paid commercial Gemini API with model training disabled on customer inputs). Personal contact names and email addresses are excluded from AI prompts.",
          "Where transfers outside the EEA occur (e.g., to the US), they are safeguarded via the EU-US Data Privacy Framework or European Commission Standard Contractual Clauses (SCCs).",
        ],
      },
      {
        heading: "4. Cookies & Self-Hosted Fonts",
        paragraphs: [
          "Ignitea.pl does not deploy third-party advertising or behavioral tracking cookies. Web fonts are self-hosted directly from our server.",
        ],
      },
      {
        heading: "5. Your Rights",
        paragraphs: [
          `You have the right to access, rectify, erase, restrict, or port your data, and to object to processing based on legitimate interests by contacting ${c.email}. You also have the right to lodge a complaint with a supervisory authority (e.g., the President of the Polish Personal Data Protection Office — UODO, or your local EU authority).`,
        ],
      },
    ],
  };
}

export function getLegalNoticeDocument(locale: Locale): LegalDocument {
  const c = COMPANY_LEGAL;

  if (locale === "pl") {
    return {
      metaTitle: "Nota prawna i Regulamin serwisu — Ignitea.pl",
      metaDescription:
        "Dane rejestrowe usługodawcy oraz Regulamin świadczenia usług drogą elektroniczną w serwisie Ignitea.pl.",
      navLabel: "Nota prawna i Regulamin",
      title: "Nota prawna i Regulamin świadczenia usług drogą elektroniczną",
      updated: "Ostatnia aktualizacja: grudzień 2026",
      intro:
        "Dokument zawiera obowiązkowe informacje o usługodawcy (art. 5 UŚUDE) oraz zasady korzystania z bezpłatnych usług elektronicznych w serwisie Ignitea.pl (art. 8 UŚUDE).",
      sections: [
        {
          heading: "1. Dane usługodawcy (docelowa spółka)",
          paragraphs: [
            `Usługodawca: ${c.legalName}`,
            `Adres siedziby: ${c.street}, ${c.postalCity}, ${c.countryPl}`,
            `NIP: ${c.nip} · VAT UE: ${c.vatEu} · KRS: ${c.krs} · REGON: ${c.regon}`,
            `Sąd rejestrowy: ${c.registryCourt} · Kapitał zakładowy: ${c.shareCapital}`,
            `Reprezentacja: ${c.representedBy} · E-mail: ${c.email} · Tel.: ${c.phone}`,
          ],
        },
        {
          heading: "2. Zakres usług elektronicznych i wymagania techniczne",
          paragraphs: [
            "Za pośrednictwem serwisu Ignitea.pl udostępniane są bezpłatne usługi elektroniczne: przeglądanie treści informacyjnych i bloga, formularz kontaktowy oraz interaktywny Wirtualny Doradca generujący wstępny brief projektowy.",
            "Do korzystania z serwisu wymagana jest aktualna przeglądarka internetowa z włączoną obsługą JavaScript oraz dostęp do sieci Internet.",
          ],
        },
        {
          heading: "3. Zakaz treści bezprawnych i zasady korzystania z AI",
          paragraphs: [
            "Użytkownik zobowiązuje się do niedostarczania za pośrednictwem formularzy oraz Wirtualnego Doradcy treści o charakterze bezprawnym, naruszających prawa osób trzecich, danych wrażliwych ani prób manipulowania działaniem systemu (w tym ataków typu Prompt Injection lub automatycznego przeciążania API).",
            "Wirtualny Doradca może korzystać z generatywnej sztucznej inteligencji (Google Gemini) w celu przygotowania wstępnego podsumowania. Wygenerowany dokument ma charakter wyłącznie poglądowy i szacunkowy — nie stanowi oferty handlowej w rozumieniu art. 66 § 1 Kodeksu cywilnego ani wiążącej porady prawnej czy finansowej.",
          ],
        },
        {
          heading: "4. Własność intelektualna i tryb reklamacyjny",
          paragraphs: [
            "Wszelkie materiały, teksty, grafiki i kod źródłowy publikowane w serwisie podlegają ochronie prawa autorskiego.",
            `Reklamacje dotyczące technicznego działania serwisu można zgłaszać na adres ${c.email}. Rozpatrujemy je w terminie 14 dni od daty otrzymania zgłoszenia.`,
          ],
        },
      ],
    };
  }

  if (locale === "de") {
    return {
      metaTitle: "Impressum & Rechtliche Hinweise — Ignitea.pl",
      metaDescription: "Pflichtangaben gemäß § 5 DDG sowie Nutzungsbedingungen für Ignitea.pl.",
      navLabel: "Impressum",
      title: "Impressum (§ 5 DDG) & Nutzungsbedingungen",
      updated: "Stand: Dezember 2026",
      intro: "Pflichtangaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) sowie rechtliche Hinweise zur Nutzung von Ignitea.pl.",
      sections: [
        {
          heading: "1. Angaben gemäß § 5 DDG",
          paragraphs: [
            `Anbieter: ${c.legalName}`,
            `Anschrift: ${c.street}, ${c.postalCity}, ${c.countryDe}`,
            `Vertreten durch: ${c.representedBy}`,
            `E-Mail: ${c.email} · Telefon: ${c.phone}`,
            `Registergericht: ${c.registryCourt} · Registernummer (KRS): ${c.krs}`,
            `Stammkapital: ${c.shareCapital} · USt-IdNr.: ${c.vatEu}`,
          ],
        },
        {
          heading: "2. Hinweis zu Kostenschätzungen und KI-Funktionen",
          paragraphs: [
            "Alle Angaben, Preisspannen und Projektbriefings aus dem Virtuellen Berater sind unverbindliche Kostenschätzungen und stellen kein rechtlich bindendes Angebot dar.",
            "Sofern der KI-Modus aktiv ist, werden Zusammenfassungen automatisiert mit Unterstützung von künstlicher Intelligenz (Google Gemini) erstellt und dienen ausschließlich der ersten Orientierung.",
          ],
        },
        {
          heading: "3. Haftung und Urheberrecht",
          paragraphs: [
            "Inhalte und Werke auf dieser Website unterliegen dem Urheberrecht. Eine missbräuchliche Nutzung der Formulare oder der API (z. B. automatisierte Anfragen oder rechtswidrige Inhalte) ist untersagt.",
          ],
        },
      ],
    };
  }

  if (locale === "es") {
    return {
      metaTitle: "Aviso Legal y Condiciones de Uso — Ignitea.pl",
      metaDescription: "Información legal conforme al art. 10 de la LSSI-CE y condiciones de uso de Ignitea.pl.",
      navLabel: "Aviso Legal",
      title: "Aviso Legal (LSSI-CE) y Condiciones de Uso",
      updated: "Última actualización: diciembre 2026",
      intro: "En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se facilitan los datos identificativos del titular del sitio web Ignitea.pl.",
      sections: [
        {
          heading: "1. Datos identificativos del prestador",
          paragraphs: [
            `Titular: ${c.legalName}`,
            `Domicilio social: ${c.street}, ${c.postalCity}, ${c.countryEs}`,
            `NIF / IVA intracomunitario: ${c.vatEu} · Registro Mercantil (KRS): ${c.krs}`,
            `Capital social: ${c.shareCapital} · Representante: ${c.representedBy}`,
            `Correo electrónico: ${c.email} · Teléfono: ${c.phone}`,
          ],
        },
        {
          heading: "2. Uso del sitio web y Asesor Virtual con IA",
          paragraphs: [
            "Queda prohibido introducir contenidos ilícitos, datos sensibles o intentar manipular o sobrecargar los endpoints de la plataforma.",
            "Los presupuestos y resúmenes generados por el Asesor Virtual (incluidos los textos asistidos por IA) tienen carácter meramente orientativo y no constituyen una oferta contractual vinculante.",
          ],
        },
      ],
    };
  }

  return {
    metaTitle: "Legal Notice & Terms of Use — Ignitea.pl",
    metaDescription: "Corporate identification, electronic services terms, and AI disclaimers for Ignitea.pl.",
    navLabel: "Legal Notice",
    title: "Legal Notice & Terms of Use",
    updated: "Last updated: December 2026",
    intro:
      "Mandatory service provider identification and terms governing the free electronic services offered on Ignitea.pl.",
    sections: [
      {
        heading: "1. Service Provider Identification",
        paragraphs: [
          `Entity: ${c.legalName}`,
          `Registered Office: ${c.street}, ${c.postalCity}, ${c.countryEn}`,
          `Tax ID (NIP): ${c.nip} · EU VAT: ${c.vatEu} · Commercial Register (KRS): ${c.krs}`,
          `Registry Court: ${c.registryCourt} · Share Capital: ${c.shareCapital}`,
          `Represented by: ${c.representedBy} · Email: ${c.email} · Phone: ${c.phone}`,
        ],
      },
      {
        heading: "2. Non-Binding Estimates & AI Transparency",
        paragraphs: [
          "All indicative investment ranges, timelines, and briefs generated by the Virtual Advisor are strictly informational estimates and do not constitute a binding commercial offer.",
          "When AI enhancement is active, summaries are generated using artificial intelligence (Google Gemini) and should be reviewed by a human specialist before making business decisions.",
        ],
      },
      {
        heading: "3. Acceptable Use & Intellectual Property",
        paragraphs: [
          "Users must not submit unlawful content, sensitive personal data, prompt-injection payloads, or automated abuse traffic to forms or API endpoints. All content and source materials on this website are protected by copyright.",
        ],
      },
    ],
  };
}

export const LEGAL_UI_COPY: Record<
  Locale,
  {
    legalNavLabel: string;
    formPrivacyPrefix: string;
    formPrivacyLink: string;
    advisorPrivacyWarning: string;
    briefLegalDisclaimer: string;
    briefAiDisclosure: string;
  }
> = {
  pl: {
    legalNavLabel: "Nota prawna i Regulamin",
    formPrivacyPrefix:
      "Dane z formularza przetwarzamy wyłącznie w celu odpowiedzi na Twoje zapytanie. Szczegóły znajdziesz w",
    formPrivacyLink: "Polityce prywatności",
    advisorPrivacyWarning:
      "Nie wpisuj tu danych osobowych wrażliwych ani poufnych tajemnic przedsiębiorstwa. W trybie AI opis celu jest analizowany przez model językowy.",
    briefLegalDisclaimer:
      "Zastrzeżenie prawne: Niniejszy dokument ma charakter wyłącznie poglądowy i szacunkowy oraz nie stanowi oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego.",
    briefAiDisclosure:
      "Informacja o przejrzystości (AI Act): Podsumowanie tego briefu zostało wygenerowane/wzbogacone automatycznie przez system generatywnej AI (Google Gemini) i wymaga indywidualnej weryfikacji.",
  },
  en: {
    legalNavLabel: "Legal Notice",
    formPrivacyPrefix:
      "We process your inquiry details solely to respond to your message. See our",
    formPrivacyLink: "Privacy Policy",
    advisorPrivacyWarning:
      "Do not enter sensitive personal data or confidential trade secrets. When AI mode is active, goal descriptions are processed by an LLM.",
    briefLegalDisclaimer:
      "Legal disclaimer: This document is a non-binding preliminary estimate for planning purposes only and does not constitute a binding commercial offer.",
    briefAiDisclosure:
      "AI Transparency Notice (EU AI Act): Parts of this brief were automatically generated/enhanced using generative AI (Google Gemini) and require human review.",
  },
  de: {
    legalNavLabel: "Impressum",
    formPrivacyPrefix:
      "Wir verarbeiten Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage. Weitere Infos finden Sie in der",
    formPrivacyLink: "Datenschutzerklärung",
    advisorPrivacyWarning:
      "Bitte geben Sie keine sensiblen personenbezogenen Daten oder vertraulichen Geschäftsgeheimnisse ein. Im KI-Modus wird der Text durch ein Sprachmodell verarbeitet.",
    briefLegalDisclaimer:
      "Rechtlicher Hinweis: Dieses Briefing ist eine unverbindliche Kostenschätzung und stellt kein rechtlich bindendes Angebot dar.",
    briefAiDisclosure:
      "KI-Transparenzhinweis (EU AI Act): Teile dieses Briefings wurden automatisiert mithilfe generativer KI (Google Gemini) erstellt und ersetzen keine individuelle Prüfung.",
  },
  es: {
    legalNavLabel: "Aviso Legal",
    formPrivacyPrefix:
      "Tratamos los datos del formulario únicamente para responder a tu consulta. Consulta nuestra",
    formPrivacyLink: "Política de privacidad",
    advisorPrivacyWarning:
      "No introduzcas datos personales sensibles ni secretos comerciales. En modo IA, el objetivo se procesa mediante un modelo de lenguaje.",
    briefLegalDisclaimer:
      "Aviso legal: Este documento tiene carácter meramente orientativo y no constituye una oferta contractual vinculante.",
    briefAiDisclosure:
      "Aviso de transparencia IA (Reglamento UE de IA): Parte de este resumen ha sido generado/enriquecido automáticamente mediante IA generativa (Google Gemini) y requiere revisión humana.",
  },
};
