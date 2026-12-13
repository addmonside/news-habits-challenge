import { cn } from "cn";
import { Pencil, Trash2 } from "lucide-react";
import { type KeyboardEvent, useState } from "react";
import type { Habit } from "@/shared/model/types";
import { Button, Checkbox, Input } from "@/shared/ui/kit";

export function HabitsItem({
  habit,
  checked,
  onToggle,
  onRename,
  onRemove,
}: {
  habit: Habit;
  checked: boolean;
  onToggle: () => void;
  onRename: (title: string) => void;
  onRemove: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(habit.title);

  const inputId = `habit-${habit.id}`;

  const checkbox = (
    <Checkbox
      id={inputId}
      variant="round"
      checked={checked}
      aria-label={`Отметить «${habit.title}»`}
      onCheckedChange={onToggle}
    />
  );

  function startEdit() {
    setTitle(habit.title);
    setEditing(true);
  }

  function commitEdit() {
    const value = title.trim();
    if (value && value !== habit.title) onRename(value);
    setEditing(false);
  }

  function cancelEdit() {
    setTitle(habit.title);
    setEditing(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      commitEdit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelEdit();
    }
  }

  return (
    <li>
      <div className="group flex items-center gap-2 rounded-xl min-h-10 transition-colors hover:bg-accent-soft/60">
        {editing ? (
          <>
            <label htmlFor={inputId} className="cursor-pointer py-1.5 pl-2">
              {checkbox}
            </label>
            <Input
              autoFocus
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onBlur={commitEdit}
              onKeyDown={handleKeyDown}
              aria-label="Название привычки"
              maxLength={80}
              className="h-8 flex-1"
            />
          </>
        ) : (
          <label
            htmlFor={inputId}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 py-1.5 pl-2"
          >
            {checkbox}
            <span
              className={cn(
                "flex-1 text-sm",
                checked ? "text-ink-subtle line-through" : "text-ink",
              )}
            >
              {habit.title}
            </span>
          </label>
        )}
        {!editing && (
          <Button
            variant="row-action"
            size="icon"
            onClick={startEdit}
            aria-label={`Изменить «${habit.title}»`}
          >
            <Pencil />
          </Button>
        )}
        <Button
          variant="row-action-destructive"
          size="icon"
          onClick={onRemove}
          aria-label="Удалить привычку"
        >
          <Trash2 />
        </Button>
      </div>
    </li>
  );
}
