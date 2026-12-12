/**
 * Утилиты работы с датами. «Дата — центр модели»: все действия привязаны
 * к выбранному дню. Ключ даты — строка `YYYY-MM-DD` в локальном времени.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Сериализует дату в локальный ключ `YYYY-MM-DD`. */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Ключ сегодняшнего дня. */
export function todayKey(now: Date = new Date()): string {
  return toDateKey(now);
}

/** Разбирает ключ `YYYY-MM-DD` в локальную дату (полночь). */
export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Проверяет корректность ключа `YYYY-MM-DD`. */
export function isValidDateKey(key: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d &&
    Number.isInteger(y) &&
    m >= 1 &&
    m <= 12
  );
}

const MONTHS_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

const WEEKDAYS = [
  "воскресенье",
  "понедельник",
  "вторник",
  "среда",
  "четверг",
  "пятница",
  "суббота",
];

/** «12 декабря 2026». */
export function formatDateLong(key: string): string {
  const date = parseDateKey(key);
  return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]} ${date.getFullYear()}`;
}

/** «Суббота · 12 декабря 2026». */
export function formatDateWithWeekday(key: string): string {
  const date = parseDateKey(key);
  const weekday = WEEKDAYS[date.getDay()];
  const cap = weekday.charAt(0).toUpperCase() + weekday.slice(1);
  return `${cap} · ${formatDateLong(key)}`;
}

/** «12 декабря». */
export function formatDateShort(key: string): string {
  const date = parseDateKey(key);
  return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]}`;
}

/** Сдвиг даты на N дней. */
export function addDays(key: string, delta: number): string {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + delta);
  return toDateKey(date);
}

/** Разница в днях между двумя ключами (b - a). */
export function diffDays(a: string, b: string): number {
  const da = parseDateKey(a).getTime();
  const db = parseDateKey(b).getTime();
  return Math.round((db - da) / DAY_MS);
}

/** Сравнивает ключи дат: -1, 0, 1. */
export function compareDateKeys(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/** ISO-дата (YYYY-MM-DD) из строки ввода — нормализация. */
export function normalizeDateInput(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) return null;
  return toDateKey(date);
}

/** Относительный день по ISO-строке («сегодня», «вчера», «3 дн. назад»). */
export function relativeDayFromIso(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const days = diffDays(toDateKey(date), todayKey());
  if (days === 0) return "сегодня";
  if (days === 1) return "вчера";
  if (days > 1 && days < 7) return `${days} дн. назад`;
  return formatDateShort(toDateKey(date));
}
