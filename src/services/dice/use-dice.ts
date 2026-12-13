import { useAtomValue, useSetAtom } from "jotai";
import { useCallback } from "react";
import { usePopup } from "../popup";
import { diceAtom, resetDiceAtom, rollDiceAtom } from "./store";

/**
 * Логика плитки кубика: показать сохранённый результат, открыть игру
 * или сбросить результат за выбранный день с подтверждением.
 */
export function useDice(date: string) {
  const dice = useAtomValue(diceAtom);
  const rollDice = useSetAtom(rollDiceAtom);
  const resetDice = useSetAtom(resetDiceAtom);
  const { openPopup } = usePopup("dice-game");
  const { openPopup: openConfirm } = usePopup("confirm");
  const existing = dice[date];

  const openDialog = useCallback(() => {
    if (existing) {
      openPopup({ value: existing.value });
      return;
    }
    openPopup({ onRoll: (value) => rollDice({ date, value }) });
  }, [existing, openPopup, rollDice, date]);

  const resetWithConfirm = useCallback(
    () =>
      openConfirm({
        title: "Сбросить результат?",
        description: "Результат броска на выбранный день будет удалён. Можно бросить снова.",
        confirmLabel: "Сбросить",
        destructive: true,
        onConfirm: () => resetDice(date),
      }),
    [date, resetDice, openConfirm],
  );

  return {
    existing,
    openDialog,
    resetWithConfirm,
  };
}
