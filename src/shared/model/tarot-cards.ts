export interface TarotCard {
  id: string;
  /** Порядковый номер аркана (0..21). */
  number: number;
  name: string;
  /** Краткое описание (прямое значение). */
  description: string;
}

/** 22 Старших Аркана Райдера–Уэйта. */
export const TAROT_CARDS: TarotCard[] = [
  {
    id: "fool",
    number: 0,
    name: "Шут",
    description: "Новое начало, свобода и лёгкость. Доверьтесь пути и сделайте первый шаг.",
  },
  {
    id: "magician",
    number: 1,
    name: "Маг",
    description: "Воля, мастерство и ресурсы. У вас есть всё, чтобы воплотить задуманное.",
  },
  {
    id: "high-priestess",
    number: 2,
    name: "Верховная Жрица",
    description: "Интуиция и скрытое знание. Прислушайтесь к внутреннему голосу.",
  },
  {
    id: "empress",
    number: 3,
    name: "Императрица",
    description: "Изобилие, забота и рост. Позвольте идее расцвести.",
  },
  {
    id: "emperor",
    number: 4,
    name: "Император",
    description: "Структура, порядок и опора. Действуйте решительно и зрело.",
  },
  {
    id: "hierophant",
    number: 5,
    name: "Иерофант",
    description: "Традиция, наставник и смысл. Ищите проверенную опору.",
  },
  {
    id: "lovers",
    number: 6,
    name: "Влюблённые",
    description: "Выбор и союз. Сердце подсказывает верное направление.",
  },
  {
    id: "chariot",
    number: 7,
    name: "Колесница",
    description: "Победа и целеустремлённость. Держите курс и не сворачивайте.",
  },
  {
    id: "strength",
    number: 8,
    name: "Сила",
    description: "Мягкая сила и мужество. Спокойствие победит напор.",
  },
  {
    id: "hermit",
    number: 9,
    name: "Отшельник",
    description: "Поиск и уединение. Ответ приходит в тишине.",
  },
  {
    id: "wheel",
    number: 10,
    name: "Колесо Фортуны",
    description: "Перемены и циклы. Поворот судьбы — в вашу пользу.",
  },
  {
    id: "justice",
    number: 11,
    name: "Справедливость",
    description: "Баланс и честность. Поступите по совести — и всё встанет на места.",
  },
  {
    id: "hanged-man",
    number: 12,
    name: "Повешенный",
    description: "Пауза и новый взгляд. Иногда отпустить — значит продвинуться.",
  },
  {
    id: "death",
    number: 13,
    name: "Смерть",
    description: "Завершение и обновление. Старое уходит, освобождая место новому.",
  },
  {
    id: "temperance",
    number: 14,
    name: "Умеренность",
    description: "Гармония и терпение. Сочетайте противоположное с умом.",
  },
  {
    id: "devil",
    number: 15,
    name: "Дьявол",
    description: "Искушение и привязанности. Осознайте, что держит вас на месте.",
  },
  {
    id: "tower",
    number: 16,
    name: "Башня",
    description: "Внезапные перемены. Крушение старого расчищает путь.",
  },
  {
    id: "star",
    number: 17,
    name: "Звезда",
    description: "Надежда и вдохновение. Свет уже виден впереди.",
  },
  {
    id: "moon",
    number: 18,
    name: "Луна",
    description: "Тайны и воображение. Не всё таково, каким кажется.",
  },
  {
    id: "sun",
    number: 19,
    name: "Солнце",
    description: "Радость, успех и ясность. Ваш день озарён светом.",
  },
  {
    id: "judgement",
    number: 20,
    name: "Суд",
    description: "Возрождение и призвание. Настало время подвести итоги.",
  },
  {
    id: "world",
    number: 21,
    name: "Мир",
    description: "Завершение и целостность. Цикл завершён — вы у цели.",
  },
];

const byId = new Map(TAROT_CARDS.map((c) => [c.id, c]));

export function getTarotCard(id: string): TarotCard | undefined {
  return byId.get(id);
}

/** Путь к SVG-изображению карты (public/tarot/*.svg). */
export function tarotImagePath(id: string): string {
  return `${import.meta.env.BASE_URL}tarot/${id}.svg`;
}
