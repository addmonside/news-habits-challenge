import { CalendarDays } from "lucide-react";
import { isValidDateKey, todayKey } from "@/shared/lib/date";
import { pluralYears } from "@/shared/lib/text";
import { Badge, Input, Label } from "@/shared/ui/kit";
import { AGE_PLACEHOLDER, getAge, zodiacSignFromDateKey } from "./zodiac";

interface ProfilePersonalFieldsProps {
  name: string;
  birthDate: string;
  error: string | null;
  onNameChange: (value: string) => void;
  onBirthDateChange: (value: string) => void;
}

/**
 * Имя и дата рождения — поля профиля. Превью возраста и знака зодиака
 * считается по вводимой дате, а не по сохранённой.
 */
export function ProfilePersonalFields({
  name,
  birthDate,
  error,
  onNameChange,
  onBirthDateChange,
}: ProfilePersonalFieldsProps) {
  const today = todayKey();
  // Будущую дату не показываем как возраст: иначе превью рисует «-4 лет».
  const hasPreviewBirthDate = birthDate !== "" && isValidDateKey(birthDate) && birthDate <= today;
  const age = hasPreviewBirthDate ? getAge(birthDate, today) : null;
  const sign = hasPreviewBirthDate ? zodiacSignFromDateKey(birthDate) : null;

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="profile-name">Имя и фамилия</Label>
        <Input
          id="profile-name"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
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
          onChange={(e) => onBirthDateChange(e.target.value)}
        />
        {error ? <p className="text-xs font-medium text-error">{error}</p> : null}
        {sign && age !== null ? (
          <div className="flex items-center gap-2 pt-1">
            <Badge variant="secondary" className="gap-1">
              <CalendarDays className="h-3 w-3" />
              {age} {pluralYears(age)}
            </Badge>
            <Badge variant="muted">
              {sign.symbol} {sign.name}
            </Badge>
          </div>
        ) : error ? null : (
          <p className="text-xs text-ink-subtle">{AGE_PLACEHOLDER}</p>
        )}
      </div>
    </div>
  );
}
