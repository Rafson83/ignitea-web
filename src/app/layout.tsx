import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ignitea — Aplikacje Webowe i Praktyczne AI dla MŚP",
  description:
    "Wystarczy jedna iskra, by uruchomić Twój biznes na nowo. W Ignitea projektujemy interaktywne aplikacje webowe i inteligentne automatyzacje AI dla MŚP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFAFA] font-sans text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}
