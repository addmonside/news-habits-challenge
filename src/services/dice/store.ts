import { atom } from "jotai";
import { localAtom } from "@/shared/lib/atom-storage";
import type { DiceRoll } from "@/shared/model/types";

/** Стор кубика (Jotai, localStorage): результат по датам. */

/** Результат броска по датам — localStorage. */
export const diceAtom = localAtom<Record<string, DiceRoll>>("dice", {});

export const rollDiceAtom = atom(null, (_get, set, payload: { date: string; value: number }) => {
  set(diceAtom, (prev) => ({
    ...prev,
    [payload.date]: { value: payload.value, rolledAt: Date.now() },
  }));
});

export const resetDiceAtom = atom(null, (_get, set, date: string) => {
  set(diceAtom, (prev) => {
    const next = { ...prev };
    delete next[date];
    return next;
  });
});
