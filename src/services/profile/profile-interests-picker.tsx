import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { INTERESTS } from "@/shared/model/interests";
import { Input, Label, Toggle } from "@/shared/ui/kit";

interface ProfileInterestsPickerProps {
  interests: string[];
  onChange: (next: string[]) => void;
}

/** Выбор интересов: поиск и чипы-переключатели. */
export function ProfileInterestsPicker({ interests, onChange }: ProfileInterestsPickerProps) {
  const [query, setQuery] = useState("");

  const filteredInterests = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INTERESTS;
    return INTERESTS.filter((interest) => interest.label.toLowerCase().includes(q));
  }, [query]);

  function toggleInterest(id: string) {
    const next = interests.includes(id)
      ? interests.filter((interest) => interest !== id)
      : [...interests, id];
    onChange(next);
  }

  return (
    <div className="space-y-2">
      <Label>Интересы</Label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по интересам"
          className="pl-9"
        />
      </div>
      <div className="flex max-h-44 flex-wrap gap-2 overflow-y-auto pt-1">
        {filteredInterests.map((interest) => (
          <Toggle
            key={interest.id}
            pressed={interests.includes(interest.id)}
            onClick={() => toggleInterest(interest.id)}
          >
            <span aria-hidden="true">{interest.emoji}</span>
            {interest.label}
          </Toggle>
        ))}
        {filteredInterests.length === 0 ? (
          <p className="text-sm text-ink-subtle">Ничего не найдено</p>
        ) : null}
      </div>
    </div>
  );
}
