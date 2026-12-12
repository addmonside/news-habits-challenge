import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { todayKey } from "@/services/date";
import { loadJSON, saveJSON } from "@/services/storage";
import type { AppState, Habit, NewsVote, Profile } from "@/shared/model/types";

const STORAGE_KEY = "state";

function defaultState(): AppState {
  return {
    version: 1,
    profile: null,
    selectedDate: todayKey(),
    habits: [],
    completions: {},
    tarot: {},
    dice: {},
    newsFeedback: {},
  };
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

interface AppStore {
  state: AppState;
  setProfile: (profile: Profile) => void;
  setSelectedDate: (date: string) => void;
  addHabit: (title: string) => void;
  removeHabit: (id: string) => void;
  toggleHabit: (date: string, habitId: string) => void;
  drawTarot: (date: string, cardId: string) => void;
  resetTarot: (date: string) => void;
  rollDice: (date: string, value: number) => void;
  resetDice: (date: string) => void;
  voteNews: (newsId: string, vote: NewsVote, topics: string[]) => void;
  resetAdaptation: () => void;
}

const AppStoreContext = createContext<AppStore | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const loaded = loadJSON<AppState>(STORAGE_KEY, defaultState());
    return { ...defaultState(), ...loaded };
  });

  // Персистентность: сохраняем состояние после каждой записи.
  useEffect(() => {
    saveJSON(STORAGE_KEY, state);
  }, [state]);

  const update = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => updater(prev));
  }, []);

  const value = useMemo<AppStore>(() => {
    return {
      state,
      setProfile: (profile) => update((prev) => ({ ...prev, profile })),
      setSelectedDate: (date) => update((prev) => ({ ...prev, selectedDate: date })),
      addHabit: (title) =>
        update((prev) => {
          const habit: Habit = { id: generateId(), title, createdAt: prev.selectedDate };
          return { ...prev, habits: [...prev.habits, habit] };
        }),
      removeHabit: (id) =>
        update((prev) => {
          const habits = prev.habits.filter((h) => h.id !== id);
          const completions: Record<string, string[]> = {};
          for (const [date, ids] of Object.entries(prev.completions)) {
            completions[date] = ids.filter((hid) => hid !== id);
          }
          return { ...prev, habits, completions };
        }),
      toggleHabit: (date, habitId) =>
        update((prev) => {
          const ids = prev.completions[date] ?? [];
          const next = ids.includes(habitId)
            ? ids.filter((id) => id !== habitId)
            : [...ids, habitId];
          return { ...prev, completions: { ...prev.completions, [date]: next } };
        }),
      drawTarot: (date, cardId) =>
        update((prev) => ({
          ...prev,
          tarot: { ...prev.tarot, [date]: { cardId, drawnAt: Date.now() } },
        })),
      resetTarot: (date) =>
        update((prev) => {
          const tarot = { ...prev.tarot };
          delete tarot[date];
          return { ...prev, tarot };
        }),
      rollDice: (date, value) =>
        update((prev) => ({
          ...prev,
          dice: { ...prev.dice, [date]: { value, rolledAt: Date.now() } },
        })),
      resetDice: (date) =>
        update((prev) => {
          const dice = { ...prev.dice };
          delete dice[date];
          return { ...prev, dice };
        }),
      voteNews: (newsId, vote, topics) =>
        update((prev) => ({
          ...prev,
          newsFeedback: { ...prev.newsFeedback, [newsId]: { vote, topics } },
        })),
      resetAdaptation: () => update((prev) => ({ ...prev, newsFeedback: {} })),
    };
  }, [state, update]);

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore(): AppStore {
  const store = useContext(AppStoreContext);
  if (!store) throw new Error("useAppStore must be used within AppStoreProvider");
  return store;
}
