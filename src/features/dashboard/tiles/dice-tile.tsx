import { useAtomValue, useSetAtom } from "jotai";
import { Dices, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { diceAtom, resetDiceAtom, rollDiceAtom } from "@/services/dice/store";
import { usePopup } from "@/services/popup";
import { selectedDateAtom } from "@/services/profile/store";
import { DICE_SIDES, diceMessage } from "@/shared/model/dice";
import { Button, Empty } from "@/shared/ui/kit";

export function DiceTile({ className }: { className?: string }) {
  const date = useAtomValue(selectedDateAtom);
  const dice = useAtomValue(diceAtom);
  const rollDice = useSetAtom(rollDiceAtom);
  const resetDice = useSetAtom(resetDiceAtom);
  const { openPopup } = usePopup("confirm");
  const result = dice[date];

  const [rolling, setRolling] = useState(false);
  const [displayValue, setDisplayValue] = useState<number | null>(null);

  function roll() {
    if (rolling) return;
    const value = 1 + Math.floor(Math.random() * DICE_SIDES);
    setRolling(true);
    const start = Date.now();

    const tick = () => {
      const elapsed = Date.now() - start;
      if (elapsed < 900) {
        setDisplayValue(1 + Math.floor(Math.random() * DICE_SIDES));
        requestAnimationFrame(tick);
      } else {
        setDisplayValue(null);
        setRolling(false);
        rollDice({ date, value });
      }
    };
    tick();
  }

  function handleReset() {
    resetDice(date);
  }

  return (
    <Tile className={className} title="Кубик" icon={<Dices className="h-4 w-4" />} entertainment>
      <Tile.Content className="items-center gap-3 text-center">
        {result && !rolling ? (
          <>
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent-hover text-4xl font-bold text-white shadow-pop">
              {result.value}
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-ink-subtle">
                Напутствие на день
              </p>
              <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-ink">
                {diceMessage(result.value)}
              </p>
            </div>
          </>
        ) : (
          <Empty
            icon={<Dices className="h-6 w-6" />}
            title="Бросьте кубик, чтобы получить напутствие на день"
            action={
              <Button onClick={roll} disabled={rolling}>
                <Dices className="h-4 w-4" />
                {rolling ? "Бросаем…" : "Бросить кубик"}
              </Button>
            }
          />
        )}

        {rolling ? (
          <div className="flex justify-center">
            <div className="flex h-16 w-16 animate-pulse items-center justify-center rounded-2xl bg-accent text-3xl font-bold text-white">
              {displayValue}
            </div>
          </div>
        ) : null}
      </Tile.Content>

      {result && !rolling ? (
        <Tile.Footer>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              openPopup({
                title: "Сбросить результат?",
                description:
                  "Результат броска на выбранный день будет удалён. Действие можно повторить.",
                confirmLabel: "Сбросить",
                destructive: true,
                onConfirm: handleReset,
              })
            }
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить результат
          </Button>
        </Tile.Footer>
      ) : null}
    </Tile>
  );
}
