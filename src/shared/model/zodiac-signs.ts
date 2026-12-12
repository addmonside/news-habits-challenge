export interface ZodiacSign {
  id: string;
  name: string;
  /** Латинское имя (для ключей источника гороскопа). */
  latin: string;
  /** Символ зодиака. */
  symbol: string;
  range: {
    start: { month: number; day: number };
    end: { month: number; day: number };
  };
}

/** Знаки зодиака. Первый — Козерог (пересекает границу года). */
export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    id: "capricorn",
    name: "Козерог",
    latin: "capricorn",
    symbol: "♑",
    range: { start: { month: 12, day: 22 }, end: { month: 1, day: 19 } },
  },
  {
    id: "aquarius",
    name: "Водолей",
    latin: "aquarius",
    symbol: "♒",
    range: { start: { month: 1, day: 20 }, end: { month: 2, day: 18 } },
  },
  {
    id: "pisces",
    name: "Рыбы",
    latin: "pisces",
    symbol: "♓",
    range: { start: { month: 2, day: 19 }, end: { month: 3, day: 20 } },
  },
  {
    id: "aries",
    name: "Овен",
    latin: "aries",
    symbol: "♈",
    range: { start: { month: 3, day: 21 }, end: { month: 4, day: 19 } },
  },
  {
    id: "taurus",
    name: "Телец",
    latin: "taurus",
    symbol: "♉",
    range: { start: { month: 4, day: 20 }, end: { month: 5, day: 20 } },
  },
  {
    id: "gemini",
    name: "Близнецы",
    latin: "gemini",
    symbol: "♊",
    range: { start: { month: 5, day: 21 }, end: { month: 6, day: 20 } },
  },
  {
    id: "cancer",
    name: "Рак",
    latin: "cancer",
    symbol: "♋",
    range: { start: { month: 6, day: 21 }, end: { month: 7, day: 22 } },
  },
  {
    id: "leo",
    name: "Лев",
    latin: "leo",
    symbol: "♌",
    range: { start: { month: 7, day: 23 }, end: { month: 8, day: 22 } },
  },
  {
    id: "virgo",
    name: "Дева",
    latin: "virgo",
    symbol: "♍",
    range: { start: { month: 8, day: 23 }, end: { month: 9, day: 22 } },
  },
  {
    id: "libra",
    name: "Весы",
    latin: "libra",
    symbol: "♎",
    range: { start: { month: 9, day: 23 }, end: { month: 10, day: 22 } },
  },
  {
    id: "scorpio",
    name: "Скорпион",
    latin: "scorpio",
    symbol: "♏",
    range: { start: { month: 10, day: 23 }, end: { month: 11, day: 21 } },
  },
  {
    id: "sagittarius",
    name: "Стрелец",
    latin: "sagittarius",
    symbol: "♐",
    range: { start: { month: 11, day: 22 }, end: { month: 12, day: 21 } },
  },
];
