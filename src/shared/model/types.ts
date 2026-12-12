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
  /** Бейдж «почему выбрано». */
  reason: string;
}

export interface HoroscopeEntry {
  date: string;
  text: string;
  signId: string;
}

/** Всё, что сохраняется в localStorage после перезагрузки. */
export interface AppState {
  version: 1;
  profile: Profile | null;
  /** Выбранный день (ключ). */
  selectedDate: string;
  habits: Habit[];
  /** дата -> id привычек, отмеченных в этот день. */
  completions: Record<string, string[]>;
  /** дата -> вытянутая карта. */
  tarot: Record<string, TarotDraw>;
  /** дата -> результат броска. */
  dice: Record<string, DiceRoll>;
  /** id новости -> оценка пользователя. */
  newsFeedback: Record<string, NewsFeedback>;
}
