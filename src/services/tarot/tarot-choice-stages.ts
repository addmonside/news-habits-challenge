/** Этапы полноэкранного выбора карты Таро. */
export type TarotChoiceStage = "deck" | "shuffling" | "dealing" | "choosing" | "picked";

export interface TarotChoiceState {
  stage: TarotChoiceStage;
  pickedCardId: string | null;
}

export type TarotChoiceAction =
  | { type: "open-deck" }
  | { type: "shuffle-end" }
  | { type: "deal-end" }
  | { type: "pick"; cardId: string };

/** Длительности этапов в миллисекундах. */
export const TAROT_CHOICE_TIMINGS = {
  shuffle: 1100,
  deal: 1050,
  reveal: 520,
  /** Для режима «уменьшить движение»: сцена проходит этапы почти сразу. */
  instant: 30,
} as const;

export const initialTarotChoiceState: TarotChoiceState = {
  stage: "deck",
  pickedCardId: null,
};

/**
 * Стартовое состояние для уже выбранной карты: диалог открывается сразу
 * на последней стадии, без колоды и тасования.
 */
export function tarotChoiceStateForCard(cardId: string): TarotChoiceState {
  return { stage: "picked", pickedCardId: cardId };
}

/**
 * Машина состояний сцены: колода → тасование → выдача → выбор → выбранная карта.
 * Каждый этап принимает только «своё» действие, поэтому повторные клики
 * и клики не по этапу ничего не меняют.
 */
export function tarotChoiceReducer(
  state: TarotChoiceState,
  action: TarotChoiceAction,
): TarotChoiceState {
  switch (action.type) {
    case "open-deck":
      return state.stage === "deck" ? { ...state, stage: "shuffling" } : state;
    case "shuffle-end":
      return state.stage === "shuffling" ? { ...state, stage: "dealing" } : state;
    case "deal-end":
      return state.stage === "dealing" ? { ...state, stage: "choosing" } : state;
    case "pick":
      return state.stage === "choosing" && action.cardId
        ? { stage: "picked", pickedCardId: action.cardId }
        : state;
    default:
      return state;
  }
}
