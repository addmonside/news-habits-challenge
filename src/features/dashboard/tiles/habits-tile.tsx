import { useAtomValue, useSetAtom } from "jotai";
import { ListChecks, Plus } from "lucide-react";
import { type KeyboardEvent, useState } from "react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { HabitsItem } from "@/services/habits/habits-item";
import { HabitsStats } from "@/services/habits/habits-stats";
import {
  addHabitAtom,
  completionsAtom,
  habitsAtom,
  removeHabitAtom,
  renameHabitAtom,
  toggleHabitAtom,
} from "@/services/habits/store";
import { selectedDateAtom } from "@/services/profile/store";
import { Button, Empty, Input } from "@/shared/ui/kit";

export function HabitsTile({ className }: { className?: string }) {
  const habits = useAtomValue(habitsAtom);
  const completions = useAtomValue(completionsAtom);
  const date = useAtomValue(selectedDateAtom);
  const addHabit = useSetAtom(addHabitAtom);
  const removeHabit = useSetAtom(removeHabitAtom);
  const renameHabit = useSetAtom(renameHabitAtom);
  const toggleHabit = useSetAtom(toggleHabitAtom);

  const [draftOpen, setDraftOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");

  const completedIds = completions[date] ?? [];
  const draftVisible = habits.length > 0 || draftOpen;

  function startDraft() {
    setDraftOpen(true);
  }

  function commitDraft() {
    const value = draftTitle.trim();
    if (value) addHabit(value);
    setDraftTitle("");
    setDraftOpen(false);
  }

  function cancelDraft() {
    setDraftTitle("");
    setDraftOpen(false);
  }

  function handleDraftKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      commitDraft();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelDraft();
    }
  }

  return (
    <Tile
      className={className}
      title="Привычки"
      icon={<ListChecks className="h-4 w-4" />}
      action={
        <Button
          variant="ghost"
          size="icon"
          onClick={startDraft}
          aria-label="Добавить привычку"
          className="h-8 w-8 rounded-xl"
        >
          <Plus className="h-4 w-4" />
        </Button>
      }
    >
      <Tile.Content>
        {draftVisible ? (
          <ul className="space-y-1">
            {habits.map((habit) => (
              <HabitsItem
                key={habit.id}
                habit={habit}
                checked={completedIds.includes(habit.id)}
                onToggle={() => toggleHabit({ date, habitId: habit.id })}
                onRename={(title) => renameHabit({ id: habit.id, title })}
                onRemove={() => removeHabit(habit.id)}
              />
            ))}
            {draftOpen ? (
              <li>
                <Input
                  autoFocus
                  value={draftTitle}
                  onChange={(event) => setDraftTitle(event.target.value)}
                  onFocus={(event) => event.currentTarget.scrollIntoView({ block: "nearest" })}
                  onBlur={commitDraft}
                  onKeyDown={handleDraftKeyDown}
                  placeholder="Новая привычка…"
                  aria-label="Название новой привычки"
                  maxLength={80}
                />
              </li>
            ) : null}
          </ul>
        ) : (
          <Empty
            icon={<ListChecks className="h-6 w-6" />}
            title="Пока пусто"
            description="Добавьте первую привычку, чтобы начать день с заботы о себе."
          />
        )}
      </Tile.Content>
      <Tile.Footer className="flex-col items-stretch gap-2">
        <HabitsStats date={date} />
      </Tile.Footer>
    </Tile>
  );
}
