import { describe, expect, it } from "vitest";
import { localHoroscope } from "@/services/horoscope/model/horoscopes";
import { cleanHoroscopeText, fetchHoroscope } from "./horoscope";

describe("cleanHoroscopeText", () => {
  it("извлекает текст из описания RSS", () => {
    const raw =
      "(С) Horo.Ru Лев. Ежедневный Любовный Гороскоп 14 декабря / 13 декабря / 12 декабря / 11 декабря В этот день ваш любимый человек будет на вас психологически давить. Любовный гороскоп для других знаков зодиака ...";
    expect(cleanHoroscopeText(raw)).toBe(
      "В этот день ваш любимый человек будет на вас психологически давить.",
    );
  });

  it("обрабатывает латинскую C и HTML-теги", () => {
    const raw =
      "(C) Horo.Ru Овен. Ежедневный Любовный Гороскоп 12 декабря / 11 декабря Сегодня <b>удачный</b> день. Любовный гороскоп для других знаков зодиака ...";
    expect(cleanHoroscopeText(raw)).toBe("Сегодня удачный день.");
  });

  it("возвращает локальный развлекательный fallback без источника", async () => {
    const entry = await fetchHoroscope("leo", "2026-12-13");
    expect(entry.text).toBe(localHoroscope("leo", "2026-12-13"));
    expect(entry.source).toBe("local");
  });
});
