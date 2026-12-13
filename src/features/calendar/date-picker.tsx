import { useAtom } from "jotai";
import { CalendarDays, ChevronDown } from "lucide-react";
import { ru } from "react-day-picker/locale";
import { selectedDateAtom } from "@/services/profile/store";
import { formatDateLong, parseDateKey, toDateKey } from "@/shared/lib/date";
import { Calendar, Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/kit";

/**
 * Выбор даты в верхней панели: прозрачный триггер (иконка календаря + дата +
 * шеврон) и всплывающий календарь (shadcn/ui Calendar + Popover).
 * Выбранный день хранится в `selectedDateAtom` («дата — центр модели»).
 */
export function DatePicker() {
  const [selectedDate, setSelectedDate] = useAtom(selectedDateAtom);
  const selected = parseDateKey(selectedDate);

  return (
    <Popover>
      <PopoverTrigger
        aria-label="Выбор даты"
        className="group flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium text-ink transition-colors hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 aria-expanded:bg-accent-soft"
      >
        <CalendarDays className="size-4 shrink-0 text-ink" aria-hidden="true" />
        <span className="whitespace-nowrap">{formatDateLong(selectedDate)}</span>
        <ChevronDown
          className="size-3.5 shrink-0 text-ink-muted transition-transform group-aria-expanded:rotate-180"
          aria-hidden="true"
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-auto rounded-xl border border-border bg-popover p-2 shadow-pop ring-0"
      >
        <Calendar
          mode="single"
          selected={selected}
          onSelect={(date) => {
            if (date) setSelectedDate(toDateKey(date));
          }}
          locale={ru}
        />
      </PopoverContent>
    </Popover>
  );
}
