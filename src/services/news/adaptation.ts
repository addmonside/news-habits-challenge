import { getInterestLabel } from "@/shared/model/interests";
import type { NewsFeedback, NewsItem } from "@/shared/model/types";

export interface ScoredNews extends NewsItem {
  score: number;
  /** Причины, повлиявшие на место новости в подборке. */
  reasons: string[];
}

/** Вес темы по оценкам пользователя («интересно» +1, «не интересно» −1). */
export function topicWeightsFromFeedback(
  feedback: Record<string, NewsFeedback>,
): Record<string, number> {
  const weights: Record<string, number> = {};
  for (const entry of Object.values(feedback)) {
    const delta = entry.vote === "interesting" ? 1 : -1;
    for (const topic of entry.topics) {
      weights[topic] = (weights[topic] ?? 0) + delta;
    }
  }
  return weights;
}

/**
 * Считает и сортирует подборку: совпадение с интересами (+2 за тему)
 * и влияние оценок пользователя (± вес темы). Возвращает объяснение.
 */
export function scoreNews(
  items: NewsItem[],
  interests: string[],
  feedback: Record<string, NewsFeedback>,
): ScoredNews[] {
  const weights = topicWeightsFromFeedback(feedback);

  return items
    .map((item) => {
      const reasons: string[] = [];
      let score = 0;

      const matched = item.topics.filter((topic) => interests.includes(topic));
      if (matched.length > 0) {
        score += 2 * matched.length;
        reasons.push(...matched.map((topic) => `интерес: ${getInterestLabel(topic)}`));
      }

      for (const topic of item.topics) {
        const weight = weights[topic] ?? 0;
        if (weight > 0) {
          score += weight;
          reasons.push(`вы отметили «${getInterestLabel(topic)}» как интересное`);
        } else if (weight < 0) {
          score += weight;
          reasons.push(`вы отметили «${getInterestLabel(topic)}» как неинтересное`);
        }
      }

      return { ...item, score, reasons };
    })
    .sort((a, b) => b.score - a.score);
}
