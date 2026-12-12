import { describe, expect, it } from "vitest";
import type { NewsFeedback, NewsItem } from "@/shared/model/types";
import { scoreNews, topicWeightsFromFeedback } from "./adaptation";

function item(id: string, topics: string[]): NewsItem {
  return {
    id,
    title: id,
    source: "s",
    url: `https://example.com/${id}`,
    publishedAt: "",
    topics,
    reason: "",
  };
}

describe("topicWeightsFromFeedback", () => {
  it("считает вес темы по оценкам", () => {
    const feedback: Record<string, NewsFeedback> = {
      a: { vote: "interesting", topics: ["science"] },
      b: { vote: "not-interesting", topics: ["science", "space"] },
      c: { vote: "interesting", topics: ["space"] },
    };
    const weights = topicWeightsFromFeedback(feedback);
    expect(weights.science).toBe(0);
    expect(weights.space).toBe(0);
  });

  it("возвращает пустые веса без оценок", () => {
    expect(topicWeightsFromFeedback({})).toEqual({});
  });
});

describe("scoreNews", () => {
  it("поднимает новости по совпавшим интересам", () => {
    const items = [item("a", []), item("b", ["science"]), item("c", ["science", "space"])];
    const scored = scoreNews(items, ["science", "space"], {});
    expect(scored[0].id).toBe("c");
    expect(scored[scored.length - 1].id).toBe("a");
  });

  it("учитывает оценки пользователя в порядке", () => {
    const items = [item("a", ["music"]), item("b", ["sport"])];
    const feedback: Record<string, NewsFeedback> = {
      liked: { vote: "interesting", topics: ["music"] },
      disliked: { vote: "not-interesting", topics: ["sport"] },
    };
    const scored = scoreNews(items, [], feedback);
    expect(scored[0].id).toBe("a");
    expect(scored[1].id).toBe("b");
  });

  it("объясняет причину выбора", () => {
    const scored = scoreNews([item("a", ["science"])], ["science"], {});
    expect(scored[0].reasons).toContain("интерес: Наука");
  });
});
