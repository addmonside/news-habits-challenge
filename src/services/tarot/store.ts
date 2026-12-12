import { atom } from "jotai";
import { localAtom } from "@/shared/lib/atom-storage";
import type { TarotDraw } from "@/shared/model/types";

/** Стор Таро (Jotai, localStorage): вытянутая карта по датам. */

/** Карта по датам — localStorage. */
export const tarotAtom = localAtom<Record<string, TarotDraw>>("tarot", {});

export const drawTarotAtom = atom(null, (_get, set, payload: { date: string; cardId: string }) => {
  set(tarotAtom, (prev) => ({
    ...prev,
    [payload.date]: { cardId: payload.cardId, drawnAt: Date.now() },
  }));
});

export const resetTarotAtom = atom(null, (_get, set, date: string) => {
  set(tarotAtom, (prev) => {
    const next = { ...prev };
    delete next[date];
    return next;
  });
});
