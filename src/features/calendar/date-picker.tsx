import { useAtom } from "jotai";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { addDays, formatDateShort } from "@/services/date";
import { selectedDateAtom } from "@/services/profile/store";
import { Button } from "@/shared/ui/kit";

export function DatePicker() {
  const [selectedDate, setSelectedDate] = useAtom(selectedDateAtom);
  const inputRef = useRef<HTMLInputElement>(null);

  function openPicker() {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.click();
    }
  }

  return (
    <div className="flex items-center gap-1 rounded-xl border border-white/50 bg-white/50 px-1 py-1 shadow-sm backdrop-blur">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => setSelectedDate(addDays(selectedDate, -1))}
        aria-label="Предыдущий день"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <button
        type="button"
        onClick={openPicker}
        className="min-w-30 rounded-lg px-2 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
      >
        {formatDateShort(selectedDate)}
      </button>
      <input
        ref={inputRef}
        type="date"
        value={selectedDate}
        onChange={(e) => {
          if (e.target.value) setSelectedDate(e.target.value);
        }}
        className="sr-only"
        aria-label="Выбор даты"
      />
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => setSelectedDate(addDays(selectedDate, 1))}
        aria-label="Следующий день"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
