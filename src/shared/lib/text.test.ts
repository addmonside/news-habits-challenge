import { describe, expect, it } from "vitest";
import { pluralYears, stableIndex } from "./text";

describe("pluralYears", () => {
  it("склоняет слово «год»", () => {
    expect(pluralYears(1)).toBe("год");
    expect(pluralYears(21)).toBe("год");
    expect(pluralYears(2)).toBe("года");
    expect(pluralYears(24)).toBe("года");
    expect(pluralYears(11)).toBe("лет");
    expect(pluralYears(25)).toBe("лет");
  });
});

describe("stableIndex", () => {
  it("детерминирован", () => {
    expect(stableIndex("seed", 10)).toBe(stableIndex("seed", 10));
    expect(stableIndex("seed", 10)).toBeGreaterThanOrEqual(0);
    expect(stableIndex("seed", 10)).toBeLessThan(10);
  });
});
