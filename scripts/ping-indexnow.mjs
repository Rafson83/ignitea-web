#!/usr/bin/env node

/**
 * Submit all public URLs from ignitea.pl/sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * Prerequisites:
 * 1. Generate a 32-char hex key, e.g.: openssl rand -hex 16
 * 2. Save the key alone inside public/<KEY>.txt and deploy the site.
 * 3. Run:
 *    INDEXNOW_KEY=<KEY> NEXT_PUBLIC_SITE_URL=https://ignitea.pl npm run seo:indexnow
 */

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ignitea.pl").replace(/\/+$/, "");
const KEY = process.env.INDEXNOW_KEY?.trim();

if (!KEY) {
  console.error(
    "Missing INDEXNOW_KEY env variable.\n" +
      "Usage: INDEXNOW_KEY=<your-32-char-key> npm run seo:indexnow"
  );
  process.exit(1);
}

const host = new URL(SITE_URL).host;
const sitemapUrl = `${SITE_URL}/sitemap.xml`;

async function main() {
  console.log(`Fetching sitemap from ${sitemapUrl}...`);
  const sitemapRes = await fetch(sitemapUrl);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap (${sitemapRes.status} ${sitemapRes.statusText})`);
  }

  const xml = await sitemapRes.text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1].trim());

  if (urls.length === 0) {
    throw new Error("No <loc> entries found in sitemap.xml");
  }

  console.log(`Found ${urls.length} URLs. Submitting to IndexNow...`);

  const payload = {
    host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList: urls,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`IndexNow rejected request (${res.status}): ${body}`);
  }

  console.log(`IndexNow accepted ${urls.length} URLs (HTTP ${res.status}).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
