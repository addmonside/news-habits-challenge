import { atom } from "jotai";
import { selectedDateAtom } from "@/services/profile/store";
import { localAtom } from "@/shared/lib/atom-storage";
import type { Habit } from "@/shared/model/types";

/**
 * Стор привычек (Jotai, localStorage). Список привычек хранится отдельно
 * от данных выполнения по датам.
 */

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Список привычек — localStorage. */
export const habitsAtom = localAtom<Habit[]>("habits", []);

/** Выполнение привычек по датам — localStorage (отдельно от списка). */
export const completionsAtom = localAtom<Record<string, string[]>>("completions", {});

export const addHabitAtom = atom(null, (get, set, title: string) => {
  const habit: Habit = { id: generateId(), title, createdAt: get(selectedDateAtom) };
  set(habitsAtom, (prev) => [...prev, habit]);
});

export const renameHabitAtom = atom(null, (_get, set, payload: { id: string; title: string }) => {
  const title = payload.title.trim();
  if (!title) return;
  set(habitsAtom, (prev) =>
    prev.map((habit) => (habit.id === payload.id ? { ...habit, title } : habit)),
  );
});

export const removeHabitAtom = atom(null, (_get, set, id: string) => {
  set(habitsAtom, (prev) => prev.filter((habit) => habit.id !== id));
  set(completionsAtom, (prev) => {
    const next: Record<string, string[]> = {};
    for (const [date, ids] of Object.entries(prev)) {
      next[date] = ids.filter((habitId) => habitId !== id);
    }
    return next;
  });
});

export const toggleHabitAtom = atom(
  null,
  (_get, set, payload: { date: string; habitId: string }) => {
    set(completionsAtom, (prev) => {
      const ids = prev[payload.date] ?? [];
      const next = ids.includes(payload.habitId)
        ? ids.filter((id) => id !== payload.habitId)
        : [...ids, payload.habitId];
      return { ...prev, [payload.date]: next };
    });
  },
);
