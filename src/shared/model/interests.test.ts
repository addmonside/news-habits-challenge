import { describe, expect, it } from "vitest";
import { INTERESTS, matchInterests } from "./interests";

describe("interests", () => {
  it("содержит фиксированный список интересов", () => {
    expect(INTERESTS.length).toBeGreaterThanOrEqual(12);
    const ids = new Set(INTERESTS.map((i) => i.id));
    expect(ids.size).toBe(INTERESTS.length);
  });

  it("сопоставляет текст с интересами по ключевым словам", () => {
    const matched = matchInterests(
      "Учёные запустили новый телескоп для изучения космоса и галактик",
    );
    expect(matched).toContain("science");
    expect(matched).toContain("space");
  });

  it("возвращает пустой список, если совпадений нет", () => {
    expect(matchInterests("Ничего интересного")).toEqual([]);
  });

  it("игнорирует регистр", () => {
    expect(matchInterests("ТЕХНОЛОГИИ и НЕЙРОСЕТИ")).toContain("tech");
  });
});
