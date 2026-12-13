import { type NewsSource, resolveNewsSources } from "./env";

export type { NewsSource };

/**
 * RSS-источники реальных новостей. Список задаётся в env `VITE_NEWS_SOURCES`
 * (JSON-массив, см. `.env.example`); без него новости недоступны.
 */
export const NEWS_SOURCES: NewsSource[] = resolveNewsSources();
