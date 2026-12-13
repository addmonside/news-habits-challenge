import { describe, expect, it } from "vitest";
import { DAILY_AFFIRMATIONS, dailyAffirmation } from "./affirmation";

describe("dailyAffirmation", () => {
  it("стабильна для одного дня", () => {
    expect(dailyAffirmation("2026-12-13")).toBe(dailyAffirmation("2026-12-13"));
  });

  it("возвращает фразу из списка", () => {
    expect(DAILY_AFFIRMATIONS).toContain(dailyAffirmation("2026-12-13"));
  });

  it("меняется при смене дня", () => {
    const values = new Set(
      ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"].map(dailyAffirmation),
    );
    expect(values.size).toBeGreaterThan(1);
  });
});
