export interface NewsSource {
  id: string;
  label: string;
  url: string;
  /** Кодировка ответа (по умолчанию utf-8). */
  encoding?: string;
}

/** RSS-источники реальных новостей. */
export const NEWS_SOURCES: NewsSource[] = [
  { id: "habr", label: "Хабр", url: "https://habr.com/ru/rss/articles/all/?fl=ru" },
  { id: "nplus1", label: "N + 1", url: "https://nplus1.ru/rss" },
  { id: "kommersant", label: "Коммерсантъ", url: "https://www.kommersant.ru/RSS/main.xml" },
  { id: "interfax", label: "Интерфакс", url: "https://www.interfax.ru/rss.asp" },
  { id: "tass", label: "ТАСС", url: "https://tass.ru/rss/v2.xml" },
];
