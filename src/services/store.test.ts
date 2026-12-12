import { createStore } from "jotai";
import { beforeEach, describe, expect, it } from "vitest";
import {
  addHabitAtom,
  completionsAtom,
  habitsAtom,
  selectedDateAtom,
  toggleHabitAtom,
} from "./store";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("store (jotai atomWithStorage)", () => {
  it("добавляет привычку в список", () => {
    const store = createStore();
    store.set(addHabitAtom, "Зарядка 10 минут");
    const habits = store.get(habitsAtom);
    expect(habits).toHaveLength(1);
    expect(habits[0].title).toBe("Зарядка 10 минут");
  });

  it("хранит список привычек отдельно от данных выполнения", () => {
    const store = createStore();
    store.set(selectedDateAtom, "2026-12-12");
    store.set(addHabitAtom, "Чтение 20 страниц");

    const habit = store.get(habitsAtom)[0];
    store.set(toggleHabitAtom, { date: "2026-12-12", habitId: habit.id });

    expect(store.get(completionsAtom)["2026-12-12"]).toContain(habit.id);

    const habitsRaw = localStorage.getItem("habits");
    const completionsRaw = localStorage.getItem("completions");
    expect(habitsRaw).toBeTruthy();
    expect(completionsRaw).toBeTruthy();
    expect(habitsRaw).not.toBe(completionsRaw);
  });

  it("сохраняет выбранную дату в sessionStorage", () => {
    const store = createStore();
    store.set(selectedDateAtom, "2026-01-05");

    expect(store.get(selectedDateAtom)).toBe("2026-01-05");
    expect(sessionStorage.getItem("selectedDate")).toContain("2026-01-05");
  });
});
