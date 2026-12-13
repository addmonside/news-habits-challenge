import { createStore } from "jotai";
import { beforeEach, describe, expect, it } from "vitest";
import { profileAtom } from "@/services/profile/store";
import { zodiacSignAtom } from "./store";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("zodiacSignAtom", () => {
  it("возвращает null, если профиль не заполнен", () => {
    const store = createStore();
    expect(store.get(zodiacSignAtom)).toBeNull();
  });

  it("определяет знак по дате рождения из профиля", () => {
    const store = createStore();
    store.set(profileAtom, { name: "Анна", birthDate: "1995-07-25", interests: [] });

    expect(store.get(zodiacSignAtom)?.id).toBe("leo");
  });

  it("возвращает null для некорректной даты", () => {
    const store = createStore();
    store.set(profileAtom, { name: "Анна", birthDate: "not-a-date", interests: [] });

    expect(store.get(zodiacSignAtom)).toBeNull();
  });
});
