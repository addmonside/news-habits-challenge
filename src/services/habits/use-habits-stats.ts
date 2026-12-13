import { useAtomValue } from "jotai";
import { useMemo } from "react";
import { addDays } from "@/shared/lib/date";
import { completionsAtom, habitsAtom } from "./store";

export function useHabitsStats(date: string) {
  const habits = useAtomValue(habitsAtom);
  const completions = useAtomValue(completionsAtom);

  const completedIds = useMemo(() => completions[date] ?? [], [date, completions]);
  const done = useMemo(
    () => habits.filter((h) => completedIds.includes(h.id)).length,
    [habits, completedIds],
  );
  const total = useMemo(() => habits.length, [habits]);
  const percent = useMemo(
    () => (total === 0 ? 0 : Math.round((done / total) * 100)),
    [total, done],
  );
  const streak = useMemo(() => currentStreak(completions, date), [completions, date]);
  const streakDays = useMemo(
    () => (streak ? `${streak} ${pluralDays(streak)} подряд` : ""),
    [streak],
  );

  return { percent, done, total, streakDays };
}

function currentStreak(completions: Record<string, string[]>, endKey: string): number {
  let streak = 0;
  let key = endKey;
  while ((completions[key]?.length ?? 0) > 0) {
    streak += 1;
    key = addDays(key, -1);
  }
  return streak;
}

/** «1 день», «3 дня», «5 дней». */
function pluralDays(value: number): string {
  const mod10 = value % 10;
  const mod100 = value % 100;
  if (mod10 === 1 && mod100 !== 11) return "день";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "дня";
  return "дней";
}
