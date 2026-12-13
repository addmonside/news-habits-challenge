import { useAtomValue, useSetAtom } from "jotai";
import { useCallback, useMemo } from "react";
import { getTarotCard, TAROT_CARDS, type TarotCard } from "@/shared/model/tarot-cards";
import { usePopup } from "../popup";
import { drawTarotAtom, resetTarotAtom, tarotAtom } from "./store";

function pickRandom(count: number, excludeIds: string[] = []): TarotCard[] {
  const arr = TAROT_CARDS.filter((card) => !excludeIds.includes(card.id));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

/**
 * Три карты для раскладки, где карта дня уже стоит по центру:
 * соседние карты случайны и не дублируют уже выбранную.
 */
function deckAround(card: TarotCard): TarotCard[] {
  const [left, right] = pickRandom(2, [card.id]);
  return [left, card, right];
}

export function useTarot(date: string) {
  const tarot = useAtomValue(tarotAtom);
  const drawTarot = useSetAtom(drawTarotAtom);
  const resetTarot = useSetAtom(resetTarotAtom);
  const { openPopup: openChoice } = usePopup("tarot-choice");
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
        ? openChoice({ cards: deckAround(existing), pickedCard: existing })
        : openChoice({
            cards: pickRandom(3),
            onPick: (cardId) => drawTarot({ date, cardId }),
          }),
    [existing, openChoice, drawTarot, date],
  );

  return {
    resetWithConfitm,
    existing,
    openDialog,
  };
}
