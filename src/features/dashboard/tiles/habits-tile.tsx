import { useAtomValue, useSetAtom } from "jotai";
import { Flame, ListChecks, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Tile } from "@/features/dashboard/tiles/tile";
import {
  addHabitAtom,
  completionsAtom,
  habitsAtom,
  removeHabitAtom,
  toggleHabitAtom,
} from "@/services/habits/store";
import { selectedDateAtom } from "@/services/profile/store";
import { addDays } from "@/shared/lib/date";
import { cn } from "@/shared/lib/utils";
import { Button, Empty, Input, Progress } from "@/shared/ui/kit";

function currentStreak(completions: Record<string, string[]>, endKey: string): number {
  let streak = 0;
  let key = endKey;
  while ((completions[key]?.length ?? 0) > 0) {
    streak += 1;
    key = addDays(key, -1);
  }
  return streak;
}

export function HabitsTile({ className }: { className?: string }) {
  const habits = useAtomValue(habitsAtom);
  const completions = useAtomValue(completionsAtom);
  const date = useAtomValue(selectedDateAtom);
  const addHabit = useSetAtom(addHabitAtom);
  const removeHabit = useSetAtom(removeHabitAtom);
  const toggleHabit = useSetAtom(toggleHabitAtom);
  const [title, setTitle] = useState("");

  const completedIds = completions[date] ?? [];
  const done = habits.filter((h) => completedIds.includes(h.id)).length;
  const total = habits.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const streak = currentStreak(completions, date);

  function handleAdd() {
    const value = title.trim();
    if (!value) return;
    addHabit(value);
    setTitle("");
  }

  return (
    <Tile
      className={className}
      title="Привычки"
      icon={<ListChecks className="h-4 w-4" />}
      action={
        streak > 0 ? (
          <span className="flex items-center gap-1 text-xs font-medium text-warning">
            <Flame className="h-3.5 w-3.5" />
            {streak} {streak % 10 === 1 && streak % 100 !== 11 ? "день" : "дней"}
          </span>
        ) : null
      }
    >
      <Tile.Content className="space-y-4">
        {habits.length > 0 ? (
          <>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>
                  {done} из {total} выполнено
                </span>
                <span>{percent}%</span>
              </div>
              <Progress value={percent} />
            </div>

            <ul className="space-y-1">
              {habits.map((habit) => {
                const checked = completedIds.includes(habit.id);
                return (
                  <li
                    key={habit.id}
                    className="group flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-white/60"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleHabit({ date, habitId: habit.id })}
                      aria-label={`Отметить «${habit.title}»`}
                      className="h-5 w-5 shrink-0 cursor-pointer rounded accent-success"
                    />
                    <span
                      className={cn(
                        "flex-1 text-sm",
                        checked ? "text-ink-subtle line-through" : "text-ink",
                      )}
                    >
                      {habit.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeHabit(habit.id)}
                      aria-label="Удалить привычку"
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-ink-subtle opacity-0 transition-opacity hover:bg-error-soft hover:text-error focus-visible:opacity-100 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <Empty
            icon={<ListChecks className="h-6 w-6" />}
            title="Пока пусто"
            description="Добавьте первую привычку, чтобы начать день с заботы о себе."
          />
        )}
      </Tile.Content>

      <Tile.Footer>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
          placeholder="Новая привычка…"
          maxLength={80}
        />
        <Button onClick={handleAdd} size="icon" aria-label="Добавить привычку">
          <Plus className="h-4 w-4" />
        </Button>
      </Tile.Footer>
    </Tile>
  );
}
