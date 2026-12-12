import { describe, expect, it } from "vitest";
import {
  addDays,
  diffDays,
  formatDateLong,
  isValidDateKey,
  parseDateKey,
  toDateKey,
  todayKey,
} from "./date";

describe("date", () => {
  it("сериализует дату в локальный ключ", () => {
    expect(toDateKey(new Date(2026, 11, 12))).toBe("2026-12-12");
    expect(toDateKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });

  it("todayKey возвращает ключ сегодняшнего дня", () => {
    const key = todayKey();
    expect(isValidDateKey(key)).toBe(true);
    expect(toDateKey(new Date())).toBe(key);
  });

  it("проверяет корректность ключа", () => {
    expect(isValidDateKey("2026-12-12")).toBe(true);
    expect(isValidDateKey("2026-13-01")).toBe(false);
    expect(isValidDateKey("2026-02-30")).toBe(false);
    expect(isValidDateKey("abc")).toBe(false);
    expect(isValidDateKey("2026-1-1")).toBe(false);
  });

  it("addDays корректно переходит через границы месяца и года", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31");
    expect(addDays("2026-12-10", 0)).toBe("2026-12-10");
  });

  it("diffDays считает разницу в днях", () => {
    expect(diffDays("2026-12-10", "2026-12-12")).toBe(2);
    expect(diffDays("2026-12-12", "2026-12-10")).toBe(-2);
  });

  it("форматирует дату", () => {
    expect(formatDateLong("2026-12-12")).toBe("12 декабря 2026");
    expect(parseDateKey("2026-12-12").getDate()).toBe(12);
  });
});
