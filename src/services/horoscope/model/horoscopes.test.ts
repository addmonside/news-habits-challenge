import { describe, expect, it } from "vitest";
import { LOCAL_HOROSCOPES, localHoroscope } from "./horoscopes";

describe("localHoroscope", () => {
  it("стабилен для пары «знак + дата»", () => {
    expect(localHoroscope("leo", "2026-12-13")).toBe(localHoroscope("leo", "2026-12-13"));
  });

  it("есть текст для всех знаков", () => {
    for (const texts of Object.values(LOCAL_HOROSCOPES)) {
      expect(texts.length).toBeGreaterThan(0);
    }
  });

  it("возвращает текст для незнакомого знака", () => {
    expect(localHoroscope("unknown", "2026-12-13").length).toBeGreaterThan(0);
  });
});
