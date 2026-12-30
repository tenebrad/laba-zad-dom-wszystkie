import "server-only";
import { poleXml } from "@/lib/sources";

export type Deal = { title: string; url: string; published: string };
const feed = "https://www.fly4free.pl/feed/";

export function selectDeals(items: unknown, now = Date.now()): Deal[] {
  if (!Array.isArray(items)) return [];
  const offers = new Map<string, Deal>();
  for (const item of items) {
    if (typeof item?.url !== "string" || typeof item.title !== "string" || typeof item.published !== "string") continue;
    const age = now - Date.parse(item.published);
    if (!Number.isFinite(age) || age < 0 || age > 72 * 3600_000) continue;
    const title = item.title.replace(/\s+/g, " ").trim();
    if (!/\d\s*(?:PLN|zł)(?!\p{L})/iu.test(title)) continue;
    let url: URL;
    try { url = new URL(item.url); } catch { continue; }
    if (url.origin !== new URL(feed).origin || url.username || url.password || url.pathname === "/") continue;
    const link = url.origin + url.pathname;
    if (!offers.has(link)) offers.set(link, { title, url: link, published: new Date(item.published).toISOString() });
  }
  return [...offers.values()].sort((a,b) => b.published.localeCompare(a.published)).slice(0,3);
}

export async function fetchDeals(): Promise<Deal[]> {
  const response = await fetch(feed, {
    headers: { Accept: "application/rss+xml, application/xml" },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 900 },
  });
  if (!response.ok) throw new Error("Nie udało się odczytać promocji.");
  const xml = await response.text();
  const items = Array.from(xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi), ([, item]) => ({
    title: poleXml(item, "title"), url: poleXml(item, "link"), published: poleXml(item, "pubDate"),
  }));
  if (!items.length) throw new Error("Brak wpisów w kanale promocji.");
  return selectDeals(items);
}
