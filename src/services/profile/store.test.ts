import { createStore } from "jotai";
import { beforeEach, describe, expect, it } from "vitest";
import { birthDateAtom, profileAtom, selectedDateAtom } from "./store";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("profile store (jotai atomWithStorage)", () => {
  it("сохраняет выбранную дату в sessionStorage", () => {
    const store = createStore();
    store.set(selectedDateAtom, "2026-01-05");

    expect(store.get(selectedDateAtom)).toBe("2026-01-05");
    expect(sessionStorage.getItem("selectedDate")).toContain("2026-01-05");
    expect(localStorage.getItem("selectedDate")).toBeNull();
  });

  it("сохраняет профиль в localStorage", () => {
    const store = createStore();
    store.set(profileAtom, { name: "Анна", birthDate: "1995-07-25", interests: ["science"] });

    expect(store.get(profileAtom)?.name).toBe("Анна");
    expect(localStorage.getItem("profile")).toContain("Анна");
    expect(sessionStorage.getItem("profile")).toBeNull();
  });

  it("читает дату рождения через birthDateAtom", () => {
    const store = createStore();
    expect(store.get(birthDateAtom)).toBeNull();

    store.set(profileAtom, { name: "Анна", birthDate: "1995-07-25", interests: ["science"] });
    expect(store.get(birthDateAtom)).toBe("1995-07-25");
  });
});
