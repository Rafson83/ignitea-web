/**
 * Centralna konfiguracja trybu działania witryny oraz danych rejestrowych podmiotu.
 *
 * TRYB "STRONA W BUDOWIE":
 * Domyślnie aktywny (true), aby chronić projekt przed publikacją niekompletnych
 * danych rejestrowych, atrap formularzy i publicznych wywołań płatnego API AI.
 *
 * Aby uruchomić pełną witrynę (np. lokalnie lub po rejestracji spółki):
 * ustaw w .env.local lub zmiennych środowiskowych hostingu:
 *   NEXT_PUBLIC_UNDER_CONSTRUCTION=false
 */
export const IS_UNDER_CONSTRUCTION =
  process.env.NEXT_PUBLIC_UNDER_CONSTRUCTION !== "false";

/**
 * Dane rejestrowe przyszłej spółki (szablon dla sp. z o.o.).
 * Przed przełączeniem NEXT_PUBLIC_UNDER_CONSTRUCTION=false uzupełnij wszystkie
 * pola oznaczone jako [DO UZUPEŁNIENIA] danymi z wpisu do KRS.
 */
export const COMPANY_LEGAL = {
  brandName: "Ignitea.pl",
  legalName: "Ignitea sp. z o.o. [DO UZUPEŁNIENIA — docelowa nazwa po rejestracji]",
  street: "[ul. Nazwa Ulicy 00/00 — DO UZUPEŁNIENIA]",
  postalCity: "[00-000 Miasto — DO UZUPEŁNIENIA]",
  countryPl: "Polska",
  countryEn: "Poland",
  countryDe: "Polen",
  countryEs: "Polonia",
  nip: "[DO UZUPEŁNIENIA]",
  vatEu: "[PL0000000000 — DO UZUPEŁNIENIA]",
  krs: "[0000000000 — DO UZUPEŁNIENIA]",
  regon: "[000000000 — DO UZUPEŁNIENIA]",
  registryCourt: "[Sąd Rejonowy właściwy dla siedziby spółki, Wydział Gospodarczy KRS]",
  shareCapital: "[5 000,00 PLN — DO UZUPEŁNIENIA]",
  representedBy: "[Zarząd Spółki — Imię i Nazwisko DO UZUPEŁNIENIA]",
  email: "kontakt@ignitea.pl",
  phone: "[+48 000 000 000 — DO UZUPEŁNIENIA]",
} as const;
