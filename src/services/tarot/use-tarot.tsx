import { useAtomValue, useSetAtom } from "jotai";
import { useCallback, useMemo } from "react";
import { getTarotCard, TAROT_CARDS, type TarotCard } from "@/shared/model/tarot-cards";
import { usePopup } from "../popup";
import { drawTarotAtom, resetTarotAtom, tarotAtom } from "./store";

function pickRandom(count: number): TarotCard[] {
  const arr = [...TAROT_CARDS];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

export function useTarot(date: string) {
  const tarot = useAtomValue(tarotAtom);
  const drawTarot = useSetAtom(drawTarotAtom);
  const resetTarot = useSetAtom(resetTarotAtom);
  const { openPopup: openChoice } = usePopup("tarot-choice");
  const { openPopup: openCard } = usePopup("tarot-card");
  const { openPopup: openConfirm } = usePopup("confirm");
  const existing = useMemo(
    () => (tarot[date] ? getTarotCard(tarot[date].cardId) : undefined),
    [date, tarot],
  );

  const resetWithConfitm = useCallback(
    () =>
      openConfirm({
        title: "Сбросить результат?",
        description: "Выбранная карта на этот день будет удалена. Можно вытянуть новую.",
        confirmLabel: "Сбросить",
        destructive: true,
        onConfirm: () => resetTarot(date),
      }),
    [date, resetTarot, openConfirm],
  );
  const openDialog = useCallback(
    () =>
      existing
        ? openCard({ card: existing })
        : openChoice({
            cards: pickRandom(3),
            onPick: (cardId) => drawTarot({ date, cardId }),
          }),
    [existing, openCard, openChoice, drawTarot, date],
  );

  return {
    resetWithConfitm,
    existing,
    openDialog,
  };
}
