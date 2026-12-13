/** Общие типы предметной области. */

export interface Profile {
  name: string;
  /** Дата рождения `YYYY-MM-DD` или null, если не указана. */
  birthDate: string | null;
  /** ID интересов (см. interests.ts). */
  interests: string[];
}

export interface Habit {
  id: string;
  title: string;
  /** Дата создания (ключ дня). */
  createdAt: string;
}

export interface TarotDraw {
  cardId: string;
  drawnAt: number;
}

export interface DiceRoll {
  value: number;
  rolledAt: number;
}

export type NewsVote = "interesting" | "not-interesting";

/** Оценка новости: голос + темы, к которым она относилась на момент оценки. */
export interface NewsFeedback {
  vote: NewsVote;
  topics: string[];
}

/** Элемент новостной подборки. */
export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  /** ISO-дата публикации (или ключ дня). */
  publishedAt: string;
  /** Совпавшие интересы (id). */
  topics: string[];
}

export interface HoroscopeEntry {
  date: string;
  text: string;
  signId: string;
  /** `remote` — внешний RSS, `local` — локальный развлекательный текст. */
  source?: "remote" | "local";
}
