import { atom } from "jotai";
import { atomWithStorage, createJSONStorage } from "jotai/utils";
import { todayKey } from "@/services/date";
import type {
  DiceRoll,
  Habit,
  NewsFeedback,
  NewsVote,
  Profile,
  TarotDraw,
} from "@/shared/model/types";

/**
 * Менеджер состояния — Jotai. Данные хранятся через `atomWithStorage`:
 * - выбранная дата — sessionStorage;
 * - профиль, привычки, выполнение, Таро, кубик, оценки новостей — localStorage.
 * Список привычек хранится отдельно от данных выполнения.
 */

const storageOptions = { getOnInit: true } as const;

/** Атом, сохраняемый в localStorage. */
function localAtom<T>(key: string, initialValue: T) {
  return atomWithStorage<T>(
    key,
    initialValue,
    createJSONStorage<T>(() => localStorage),
    storageOptions,
  );
}

/** Атом, сохраняемый в sessionStorage. */
function sessionAtom<T>(key: string, initialValue: T) {
  return atomWithStorage<T>(
    key,
    initialValue,
    createJSONStorage<T>(() => sessionStorage),
    storageOptions,
  );
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Выбранная дата — sessionStorage (живёт до закрытия вкладки). */
export const selectedDateAtom = sessionAtom("selectedDate", todayKey());

/** Профиль — localStorage. */
export const profileAtom = localAtom<Profile | null>("profile", null);

/** Список привычек — localStorage (отдельно от выполнения). */
export const habitsAtom = localAtom<Habit[]>("habits", []);

/** Выполнение привычек по датам — localStorage. */
export const completionsAtom = localAtom<Record<string, string[]>>("completions", {});

/** Карта Таро по датам — localStorage. */
export const tarotAtom = localAtom<Record<string, TarotDraw>>("tarot", {});

/** Результат кубика по датам — localStorage. */
export const diceAtom = localAtom<Record<string, DiceRoll>>("dice", {});

/** Оценки новостей для адаптации — localStorage. */
export const newsFeedbackAtom = localAtom<Record<string, NewsFeedback>>("newsFeedback", {});

// ---------- Действия ----------

export const addHabitAtom = atom(null, (get, set, title: string) => {
  const habit: Habit = { id: generateId(), title, createdAt: get(selectedDateAtom) };
  set(habitsAtom, (prev) => [...prev, habit]);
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

export const drawTarotAtom = atom(null, (_get, set, payload: { date: string; cardId: string }) => {
  set(tarotAtom, (prev) => ({
    ...prev,
    [payload.date]: { cardId: payload.cardId, drawnAt: Date.now() },
  }));
});

export const resetTarotAtom = atom(null, (_get, set, date: string) => {
  set(tarotAtom, (prev) => {
    const next = { ...prev };
    delete next[date];
    return next;
  });
});

export const rollDiceAtom = atom(null, (_get, set, payload: { date: string; value: number }) => {
  set(diceAtom, (prev) => ({
    ...prev,
    [payload.date]: { value: payload.value, rolledAt: Date.now() },
  }));
});

export const resetDiceAtom = atom(null, (_get, set, date: string) => {
  set(diceAtom, (prev) => {
    const next = { ...prev };
    delete next[date];
    return next;
  });
});

export const voteNewsAtom = atom(
  null,
  (_get, set, payload: { newsId: string; vote: NewsVote; topics: string[] }) => {
    set(newsFeedbackAtom, (prev) => ({
      ...prev,
      [payload.newsId]: { vote: payload.vote, topics: payload.topics },
    }));
  },
);

export const resetAdaptationAtom = atom(null, (_get, set) => {
  set(newsFeedbackAtom, {});
});
