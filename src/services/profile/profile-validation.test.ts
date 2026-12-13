import { describe, expect, it } from "vitest";
import { addDays, todayKey } from "@/shared/lib/date";
import { validateBirthDate } from "./profile-validation";

describe("validateBirthDate", () => {
  it("пропускает пустую дату", () => {
    expect(validateBirthDate("")).toBeNull();
  });

  it("пропускает корректную дату в прошлом", () => {
    expect(validateBirthDate("1995-07-25")).toBeNull();
  });

  it("отклоняет несуществующую дату", () => {
    expect(validateBirthDate("2026-02-31")).toBe("Введите корректную дату рождения");
    expect(validateBirthDate("25.07.1995")).toBe("Введите корректную дату рождения");
  });

  it("отклоняет дату в будущем", () => {
    expect(validateBirthDate(addDays(todayKey(), 1))).toBe("Дата рождения не может быть в будущем");
  });
});
