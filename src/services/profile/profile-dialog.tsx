import { useAtom } from "jotai";
import { CalendarDays, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { isValidDateKey, todayKey } from "@/shared/lib/date";
import { getAge, zodiacSignFromDateKey } from "@/services/horoscope/zodiac";
import { profileAtom } from "@/services/profile/store";
import { INTERESTS } from "@/shared/model/interests";
import { Badge, Button, Dialog, Input, Label, Toggle, useToast } from "@/shared/ui/kit";

export function ProfileDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [profile, setProfile] = useAtom(profileAtom);
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setName(profile?.name ?? "");
      setBirthDate(profile?.birthDate ?? "");
      setInterests(profile?.interests ?? []);
      setQuery("");
      setError(null);
    }
  }, [open, profile]);

  const filteredInterests = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INTERESTS;
    return INTERESTS.filter((interest) => interest.label.toLowerCase().includes(q));
  }, [query]);

  const sign = birthDate && isValidDateKey(birthDate) ? zodiacSignFromDateKey(birthDate) : null;
  const age = birthDate && isValidDateKey(birthDate) ? getAge(birthDate, todayKey()) : null;

  function toggleInterest(id: string) {
    setInterests((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function handleSave() {
    if (birthDate) {
      if (!isValidDateKey(birthDate)) {
        setError("Введите корректную дату рождения");
        return;
      }
      if (birthDate > todayKey()) {
        setError("Дата рождения не может быть в будущем");
        return;
      }
    }
    setProfile({ name: name.trim(), birthDate: birthDate || null, interests });
    toast({ variant: "success", title: "Профиль сохранён" });
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} title="Профиль" description="Дата рождения и интересы">
      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="profile-name">Имя и фамилия</Label>
          <Input
            id="profile-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Анна Смирнова"
            autoComplete="off"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-birthdate">Дата рождения</Label>
          <Input
            id="profile-birthdate"
            type="date"
            value={birthDate}
            max={todayKey()}
            onChange={(e) => {
              setBirthDate(e.target.value);
              setError(null);
            }}
          />
          {error ? <p className="text-xs font-medium text-error">{error}</p> : null}
          {sign && age !== null ? (
            <div className="flex items-center gap-2 pt-1">
              <Badge variant="secondary" className="gap-1">
                <CalendarDays className="h-3 w-3" />
                {age} {age % 10 === 1 && age % 100 !== 11 ? "год" : "лет"}
              </Badge>
              <Badge variant="muted">
                {sign.symbol} {sign.name}
              </Badge>
            </div>
          ) : (
            <p className="text-xs text-ink-subtle">
              Возраст и знак появятся после ввода даты рождения
            </p>
          )}
        </div>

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

        <div className="flex justify-end gap-2 pt-1">
          <Button variant="ghost" onClick={onClose}>
            Отмена
          </Button>
          <Button onClick={handleSave}>Сохранить</Button>
        </div>
      </div>
    </Dialog>
  );
}
