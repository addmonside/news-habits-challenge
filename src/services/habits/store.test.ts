import { createStore } from "jotai";
import { beforeEach, describe, expect, it } from "vitest";
import {
  addHabitAtom,
  completionsAtom,
  habitsAtom,
  renameHabitAtom,
  toggleHabitAtom,
} from "@/services/habits/store";
import { selectedDateAtom } from "@/services/profile/store";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("habits store (jotai atomWithStorage)", () => {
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

  it("переименовывает привычку, не трогая отметки", () => {
    const store = createStore();
    store.set(selectedDateAtom, "2026-12-12");
    store.set(addHabitAtom, "Чтение");

    const habit = store.get(habitsAtom)[0];
    store.set(toggleHabitAtom, { date: "2026-12-12", habitId: habit.id });
    store.set(renameHabitAtom, { id: habit.id, title: "  Чтение 20 страниц  " });

    expect(store.get(habitsAtom)[0].title).toBe("Чтение 20 страниц");
    expect(store.get(completionsAtom)["2026-12-12"]).toContain(habit.id);
  });
});
