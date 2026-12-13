import { isValidDateKey, todayKey } from "@/shared/lib/date";

/**
 * Проверяет дату рождения перед сохранением профиля.
 * Возвращает текст ошибки или `null`, если дата корректна (пустая — допустима).
 */
export function validateBirthDate(value: string): string | null {
  if (!value) return null;
  if (!isValidDateKey(value)) return "Введите корректную дату рождения";
  if (value > todayKey()) return "Дата рождения не может быть в будущем";
  return null;
}
