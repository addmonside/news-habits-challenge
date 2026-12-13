import { describe, expect, it } from "vitest";
import { DICE_MESSAGES, DICE_PRAISES, DICE_SIDES, diceMessage, diceMessages } from "./dice";

describe("dice", () => {
  it("кубик имеет 32 стороны и 32 сообщения", () => {
    expect(DICE_SIDES).toBe(32);
    expect(DICE_MESSAGES.length).toBe(32);
  });

  it("возвращает сообщение по значению", () => {
    expect(diceMessage(1)).toBe(DICE_MESSAGES[0]);
    expect(diceMessage(32)).toBe(DICE_MESSAGES[31]);
  });

  it("ограничивает значение диапазоном 1..32", () => {
    expect(diceMessage(0)).toBe(DICE_MESSAGES[0]);
    expect(diceMessage(99)).toBe(DICE_MESSAGES[31]);
  });

  it("возвращает основное напутствие и несколько хвалебных фраз", () => {
    const messages = diceMessages(7);
    expect(messages).toHaveLength(3);
    expect(messages[0]).toBe(diceMessage(7));
    expect(messages.slice(1).every((phrase) => DICE_PRAISES.includes(phrase))).toBe(true);
  });
});
