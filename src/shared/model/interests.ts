export interface Interest {
  id: string;
  label: string;
  emoji: string;
  /** Ключевые слова для сопоставления с заголовками/описаниями новостей. */
  keywords: string[];
}

/** Фиксированный список интересов. */
export const INTERESTS: Interest[] = [
  {
    id: "tech",
    label: "Технологии",
    emoji: "💻",
    keywords: [
      "технолог",
      "гаджет",
      "смартфон",
      "нейросет",
      "искусственный интеллект",
      "чат-бот",
      "приложени",
      "стартап",
      "чип",
      "процессор",
      "робот",
      "разработчик",
      "программ",
      "софт",
      "квант",
      "it-",
      "ai",
    ],
  },
  {
    id: "science",
    label: "Наука",
    emoji: "🔬",
    keywords: [
      "наук",
      "исследован",
      "учён",
      "учен",
      "физик",
      "хими",
      "биолог",
      "эксперимент",
      "открытие",
      "днк",
      "ген",
    ],
  },
  {
    id: "space",
    label: "Космос",
    emoji: "🪐",
    keywords: [
      "космос",
      "космич",
      "ракет",
      "спутник",
      "астроном",
      "планет",
      "галактик",
      "марс",
      "лун",
      "телескоп",
      "орбит",
      "nasa",
      "роскосмос",
      "звезд",
    ],
  },
  {
    id: "health",
    label: "Медицина",
    emoji: "🩺",
    keywords: [
      "медицин",
      "здоров",
      "врач",
      "болезн",
      "вакцин",
      "лекарств",
      "вирус",
      "терапи",
      "клиник",
      "иммунитет",
    ],
  },
  {
    id: "music",
    label: "Музыка",
    emoji: "🎵",
    keywords: [
      "музык",
      "альбом",
      "певец",
      "певиц",
      "концерт",
      "группа",
      "трек",
      "сингл",
      "артист",
      "исполнитель",
    ],
  },
  {
    id: "movies",
    label: "Кино и сериалы",
    emoji: "🎬",
    keywords: [
      "кино",
      "фильм",
      "сериал",
      "актёр",
      "актер",
      "режиссёр",
      "режиссер",
      "премьер",
      "трейлер",
    ],
  },
  {
    id: "culture",
    label: "Культура",
    emoji: "🎭",
    keywords: ["культур", "музей", "театр", "выставк", "литератур", "книг", "искусств"],
  },
  {
    id: "sport",
    label: "Спорт",
    emoji: "⚽",
    keywords: [
      "спорт",
      "футбол",
      "хоккей",
      "матч",
      "чемпионат",
      "турнир",
      "команда",
      "игрок",
      "теннис",
      "олимпиад",
    ],
  },
  {
    id: "economy",
    label: "Экономика",
    emoji: "📈",
    keywords: [
      "экономик",
      "рубль",
      "доллар",
      "курс",
      "инфляци",
      "банк",
      "финанс",
      "бюджет",
      "ввп",
      "ставка",
    ],
  },
  {
    id: "politics",
    label: "Политика",
    emoji: "🏛️",
    keywords: [
      "политик",
      "президент",
      "парламент",
      "выбор",
      "закон",
      "депутат",
      "правительств",
      "санкци",
    ],
  },
  {
    id: "business",
    label: "Бизнес",
    emoji: "💼",
    keywords: ["бизнес", "компани", "рынок", "акци", "инвестиц", "выручка", "прибыль"],
  },
  {
    id: "auto",
    label: "Авто",
    emoji: "🚗",
    keywords: ["авто", "автомобил", "машин", "электромобиль", "двигател", "tesla"],
  },
  {
    id: "travel",
    label: "Путешествия",
    emoji: "✈️",
    keywords: ["путешеств", "туризм", "отель", "авиа", "рейс", "аэропорт", "курорт"],
  },
  {
    id: "food",
    label: "Еда",
    emoji: "🍽️",
    keywords: ["еда", "рецепт", "ресторан", "продукт", "кухн", "кофе", "гастроном"],
  },
];

const byId = new Map(INTERESTS.map((i) => [i.id, i]));

export function getInterest(id: string): Interest | undefined {
  return byId.get(id);
}

export function getInterestLabel(id: string): string {
  return byId.get(id)?.label ?? id;
}

/** Находит интересы, ключевые слова которых встречаются в тексте. */
export function matchInterests(text: string): string[] {
  const normalized = text.toLowerCase();
  const matched: string[] = [];
  for (const interest of INTERESTS) {
    if (interest.keywords.some((kw) => normalized.includes(kw))) {
      matched.push(interest.id);
    }
  }
  return matched;
}
