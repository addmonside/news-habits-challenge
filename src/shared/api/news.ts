import { stripHtml } from "@/shared/lib/text";
import { getInterestLabel, matchInterests } from "@/shared/model/interests";
import { NEWS_SOURCES } from "@/shared/model/news-sources";
import type { NewsItem } from "@/shared/model/types";
import { fetchText } from "./http";
import { parseFeed } from "./rss";

function hashString(input: string): string {
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = ((hash << 5) + hash + input.charCodeAt(i)) | 0;
  }
  return (hash >>> 0).toString(36);
}

export async function fetchNews(): Promise<NewsItem[]> {
  const results = await Promise.allSettled(
    NEWS_SOURCES.map(async (source) => {
      const xml = await fetchText(source.url, source.encoding ?? "utf-8");
      const entries = parseFeed(xml);
      return entries
        .filter((entry) => entry.title && entry.link)
        .map((entry) => {
          const description = stripHtml(entry.description);
          const haystack = `${entry.title} ${description}`;
          const topics = matchInterests(haystack);
          return {
            id: hashString(entry.link),
            title: entry.title,
            source: source.label,
            url: entry.link,
            publishedAt: entry.pubDate ?? "",
            topics,
            reason: topics.length > 0 ? getInterestLabel(topics[0]) : "",
          } satisfies NewsItem;
        });
    }),
  );

  const items: NewsItem[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") items.push(...result.value);
  }

  if (items.length === 0) {
    throw new Error("Источник новостей недоступен");
  }

  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
