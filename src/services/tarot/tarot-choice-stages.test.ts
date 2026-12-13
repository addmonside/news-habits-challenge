import { describe, expect, it } from "vitest";
import {
  initialTarotChoiceState,
  type TarotChoiceAction,
  type TarotChoiceState,
  tarotChoiceReducer,
  tarotChoiceStateForCard,
} from "./tarot-choice-stages";

function run(actions: TarotChoiceAction[]): TarotChoiceState {
  return actions.reduce(tarotChoiceReducer, initialTarotChoiceState);
}

describe("tarotChoiceReducer", () => {
  it("проходит сценарий колода → тасование → выдача → выбор → карта", () => {
    const state = run([
      { type: "open-deck" },
      { type: "shuffle-end" },
      { type: "deal-end" },
      { type: "pick", cardId: "sun" },
    ]);

    expect(state).toEqual({ stage: "picked", pickedCardId: "sun" });
  });

  it("перемешивает колоду только по действию пользователя", () => {
    expect(initialTarotChoiceState.stage).toBe("deck");
    expect(run([]).stage).toBe("deck");
  });

  it("игнорирует повторный клик по колоде и выбор не по этапу", () => {
    const opening = run([{ type: "open-deck" }, { type: "open-deck" }]);
    expect(opening.stage).toBe("shuffling");

    const earlyPick = run([{ type: "pick", cardId: "sun" }]);
    expect(earlyPick).toEqual(initialTarotChoiceState);

    const dealPick = run([
      { type: "open-deck" },
      { type: "shuffle-end" },
      { type: "pick", cardId: "sun" },
    ]);
    expect(dealPick).toEqual({ stage: "dealing", pickedCardId: null });
  });

  it("фиксирует только одну карту и не даёт выбрать вторую", () => {
    const first = run([
      { type: "open-deck" },
      { type: "shuffle-end" },
      { type: "deal-end" },
      { type: "pick", cardId: "moon" },
    ]);
    const second = tarotChoiceReducer(first, { type: "pick", cardId: "sun" });

    expect(second.pickedCardId).toBe("moon");
  });

  it("не перескакивает этапы без соответствующих событий", () => {
    expect(run([{ type: "shuffle-end" }])).toEqual(initialTarotChoiceState);
    expect(run([{ type: "deal-end" }])).toEqual(initialTarotChoiceState);
  });

  it("стартует с последней стадии, если карта уже выбрана", () => {
    const state = tarotChoiceStateForCard("sun");

    expect(state).toEqual({ stage: "picked", pickedCardId: "sun" });

    // Второй выбор в режиме просмотра ничего не меняет.
    expect(tarotChoiceReducer(state, { type: "pick", cardId: "moon" })).toEqual(state);
  });
});
