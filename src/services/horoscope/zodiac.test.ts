import { describe, expect, it } from "vitest";
import { getAge, getZodiacSign, zodiacSignFromDateKey } from "./zodiac";

describe("zodiac", () => {
  it("определяет знак по дате", () => {
    expect(getZodiacSign(1, 15).id).toBe("capricorn");
    expect(getZodiacSign(7, 25).id).toBe("leo");
    expect(getZodiacSign(12, 21).id).toBe("sagittarius");
    expect(getZodiacSign(12, 22).id).toBe("capricorn");
    expect(getZodiacSign(3, 21).id).toBe("aries");
    expect(getZodiacSign(2, 19).id).toBe("pisces");
  });

  it("определяет знак по ключу даты", () => {
    expect(zodiacSignFromDateKey("1995-07-25").id).toBe("leo");
  });

  it("считает возраст", () => {
    expect(getAge("1990-06-15", "2026-12-12")).toBe(36);
    expect(getAge("1990-06-15", "2026-06-14")).toBe(35);
    expect(getAge("2000-02-29", "2026-02-28")).toBe(25);
  });
});
