import { cn } from "cn";
import { useAtom, useAtomValue } from "jotai";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { completionsAtom } from "@/services/habits/store";
import { selectedDateAtom } from "@/services/profile/store";
import { addDays, formatDateShort, toDateKey, todayKey } from "@/shared/lib/date";
import { Button } from "@/shared/ui/kit";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const MONTHS = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

/**
 * Календарь-плитка: выбор дня и история отметок привычек.
 * Точка под числом означает, что в этот день была хотя бы одна отметка.
 */
export function CalendarTile({ className }: { className?: string }) {
  const [selected, setSelectedDate] = useAtom(selectedDateAtom);
  const completions = useAtomValue(completionsAtom);
  const today = todayKey();
  const [year, month] = selected.split("-").map(Number);

  const first = new Date(year, month - 1, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const gridStart = addDays(toDateKey(first), -startOffset);

  const cells: string[] = [];
  for (let i = 0; i < 42; i++) cells.push(addDays(gridStart, i));

  const viewMonth = `${year}-${String(month).padStart(2, "0")}`;

  function shiftMonth(delta: number) {
    const d = new Date(year, month - 1 + delta, 1);
    setSelectedDate(toDateKey(d));
  }

  return (
    <Tile
      className={className}
      title="Календарь"
      icon={<CalendarDays className="h-4 w-4" />}
      action={
        <Button
          variant="ghost"
          size="sm"
          className="h-8"
          onClick={() => setSelectedDate(today)}
          aria-label="Перейти к сегодняшнему дню"
        >
          Сегодня
        </Button>
      }
    >
      <Tile.Content className="gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ink">
            {MONTHS[month - 1]} {year}
          </span>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => shiftMonth(-1)}
              aria-label="Предыдущий месяц"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => shiftMonth(1)}
              aria-label="Следующий месяц"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((day) => (
            <span key={day} className="py-1 text-xs font-medium text-ink-subtle">
              {day}
            </span>
          ))}
          {cells.map((cell) => {
            const inMonth = cell.startsWith(viewMonth);
            const isSelected = cell === selected;
            const isToday = cell === today;
            const done = completions[cell]?.length ?? 0;
            return (
              <button
                key={cell}
                type="button"
                onClick={() => setSelectedDate(cell)}
                aria-label={`${formatDateShort(cell)}${done > 0 ? `, отметок: ${done}` : ""}`}
                aria-current={isSelected ? "date" : undefined}
                className={cn(
                  "relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
                  inMonth ? "text-ink" : "text-ink-subtle/50",
                  isSelected
                    ? "bg-accent font-semibold text-white shadow-soft"
                    : "hover:bg-accent-soft",
                  isToday && !isSelected ? "ring-1 ring-inset ring-accent" : "",
                )}
              >
                {Number(cell.slice(-2))}
                {done > 0 ? (
                  <span
                    className={cn(
                      "absolute bottom-1 h-1.5 w-1.5 rounded-full",
                      isSelected ? "bg-white" : "bg-success",
                    )}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </Tile.Content>
      <Tile.Footer>
        <p className="text-xs text-ink-muted">Точка под датой — отмечена хотя бы одна привычка.</p>
      </Tile.Footer>
    </Tile>
  );
}
