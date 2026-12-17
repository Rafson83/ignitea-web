import Link from "next/link";
import "./globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="pl">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFA] px-6 text-center font-sans text-[#111827] antialiased">
        <span className="rounded-md bg-[#FFF7ED] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
          404
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Strona nie została znaleziona
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4B5563]">
          Sprawdź adres URL lub wróć na stronę główną Ignitea.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/pl"
            className="rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
          >
            Strona główna (PL)
          </Link>
          <Link
            href="/en"
            className="rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 text-xs font-semibold text-[#111827] transition-colors hover:border-[#EA580C]"
          >
            Home (EN)
          </Link>
        </div>
      </body>
    </html>
  );
}
