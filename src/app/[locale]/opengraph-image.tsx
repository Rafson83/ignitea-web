import { ImageResponse } from "next/og";
import { DEFAULT_LOCALE, LOCALES, isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAFA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top brand bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: "#FFF7ED",
                border: "2px solid rgba(234, 88, 12, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12.6 2.5C12.8 6.4 16.3 8.1 17.5 11.4C18.5 14.1 17.4 17.6 14.9 19.4C13.9 20.1 12.8 20.5 11.7 20.5C8.3 20.5 6 17.8 6 14.5C6 11.9 7.6 9.6 9.3 8C9.2 9.8 10.1 11 11.1 11.5C10.5 8.5 11.2 5.2 12.6 2.5Z"
                  fill="#EA580C"
                />
                <path
                  d="M12.1 12.8C13.4 13.7 14 15.1 13.6 16.5C13.3 17.5 12.5 18.2 11.5 18.2C10.3 18.2 9.5 17.3 9.5 16.1C9.5 14.9 10.6 13.7 12.1 12.8Z"
                  fill="#FFF7ED"
                />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 30, fontWeight: 800, color: "#111827", letterSpacing: -0.5 }}>
                Ignitea<span style={{ color: "#EA580C" }}>.</span>
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#6B7280", letterSpacing: 2 }}>
                WEB & AI STUDIO
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              background: "#FFF7ED",
              border: "1px solid rgba(234, 88, 12, 0.25)",
              color: "#C2410C",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            {dict.hero.eyebrow}
          </div>
        </div>

        {/* Center copy */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.12,
              letterSpacing: -1.2,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>{dict.hero.titlePart1}</span>
            <span style={{ color: "#EA580C" }}>{dict.hero.titleHighlight}</span>
          </div>
          <div style={{ fontSize: 24, color: "#4B5563", lineHeight: 1.45 }}>
            {dict.meta.description}
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E7EB",
            paddingTop: 24,
            fontSize: 18,
            color: "#6B7280",
          }}
        >
          <span style={{ fontWeight: 700, color: "#111827" }}>ignitea.pl</span>
          <span>PL · EN · DE · ES</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
