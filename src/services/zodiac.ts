import { ZODIAC_SIGNS, type ZodiacSign } from "@/shared/model/zodiac-signs";

/**
 * Определяет знак зодиака по дню и месяцу рождения (астрономические границы).
 */
export function getZodiacSign(month: number, day: number): ZodiacSign {
  for (const sign of ZODIAC_SIGNS) {
    const { start, end } = sign.range;
    const afterStart = month > start.month || (month === start.month && day >= start.day);
    const beforeEnd = month < end.month || (month === end.month && day <= end.day);
    if (afterStart && beforeEnd) return sign;
  }
  // Козерог пересекает границу года (22.12 – 19.01)
  return ZODIAC_SIGNS[0];
}

/** Знак зодиака по строке `YYYY-MM-DD`. */
export function zodiacSignFromDateKey(key: string): ZodiacSign {
  const [y, m, d] = key.split("-").map(Number);
  void y;
  return getZodiacSign(m, d);
}

/** Полных лет на указанную дату. */
export function getAge(birthKey: string, onKey: string): number {
  const [by, bm, bd] = birthKey.split("-").map(Number);
  const [oy, om, od] = onKey.split("-").map(Number);
  let age = oy - by;
  if (om < bm || (om === bm && od < bd)) age -= 1;
  return age;
}

/** Плейсхолдер-текст для поля возраста. */
export const AGE_PLACEHOLDER = "Возраст и знак появятся после ввода даты рождения";
