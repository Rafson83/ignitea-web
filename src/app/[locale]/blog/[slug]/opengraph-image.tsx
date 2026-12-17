import { ImageResponse } from "next/og";
import { DEFAULT_LOCALE, LOCALES, isValidLocale } from "@/lib/i18n";
import { BLOG_ARTICLES } from "@/data/blog";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    BLOG_ARTICLES.map((article) => ({ locale, slug: article.slug }))
  );
}

export default async function BlogArticleOgImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) ?? BLOG_ARTICLES[0];
  const content = article.locales[locale];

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
          padding: "60px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: "#FFF7ED",
                border: "2px solid rgba(234, 88, 12, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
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
            <span style={{ fontSize: 26, fontWeight: 800, color: "#111827" }}>
              Ignitea<span style={{ color: "#EA580C" }}>.</span> Blog
            </span>
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: 999,
              background: "#FFF7ED",
              border: "1px solid rgba(234, 88, 12, 0.25)",
              color: "#C2410C",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 1.2,
            }}
          >
            {content.categoryLabel.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 1020 }}>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.16,
              letterSpacing: -1,
            }}
          >
            {content.title}
          </div>
          <div style={{ fontSize: 22, color: "#4B5563", lineHeight: 1.45 }}>
            {content.excerpt}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E7EB",
            paddingTop: 22,
            fontSize: 18,
            color: "#6B7280",
          }}
        >
          <span style={{ fontWeight: 700, color: "#111827" }}>{article.author}</span>
          <span>ignitea.pl/{locale}/blog</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
