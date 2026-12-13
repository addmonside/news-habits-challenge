import { useAtomValue } from "jotai";
import { Dices, RotateCcw } from "lucide-react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { diceMessages } from "@/services/dice/dice";
import { DiceFace } from "@/services/dice/dice-face";
import { useDice } from "@/services/dice/use-dice";
import { selectedDateAtom } from "@/services/profile/store";
import { Button } from "@/shared/ui/kit";
import { Text } from "@/shared/ui/text";

export function DiceTile({ className }: { className?: string }) {
  const date = useAtomValue(selectedDateAtom);
  const { existing, openDialog, resetWithConfirm } = useDice(date);

  return (
    <Tile className={className} title="Кубик" icon={<Dices className="h-4 w-4" />} entertainment>
      <Tile.Content className="items-center gap-3 text-center">
        <button
          type="button"
          onClick={openDialog}
          className="rounded-[24%] transition-transform hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          aria-label={existing ? "Открыть результат броска" : "Бросить кубик"}
        >
          <DiceFace value={existing?.value} className="h-20 w-20" />
        </button>

        {existing ? (
          <div className="space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-subtle">
              Напутствие на день
            </p>
            {diceMessages(existing.value).map((phrase, index) => (
              <Text
                key={phrase}
                variant={index === 0 ? "default" : "muted"}
                size={index === 0 ? "sm" : "xs"}
                className="mx-auto max-w-xs leading-relaxed"
              >
                {phrase}
              </Text>
            ))}
          </div>
        ) : (
          <Text variant="muted" size="sm" className="mx-auto max-w-xs leading-relaxed">
            Бросьте кубик, чтобы получить напутствие на день
          </Text>
        )}
      </Tile.Content>

      <Tile.Footer>
        {existing ? (
          <Button variant="ghost" size="sm" onClick={resetWithConfirm}>
            <RotateCcw />
            Сбросить результат
          </Button>
        ) : (
          <Button onClick={openDialog}>
            <Dices />
            Бросить кубик
          </Button>
        )}
      </Tile.Footer>
    </Tile>
  );
}
