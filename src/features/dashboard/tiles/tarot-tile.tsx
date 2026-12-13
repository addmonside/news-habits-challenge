import { useAtomValue } from "jotai";
import { Galaxy, RotateCcw } from "lucide-react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { selectedDateAtom } from "@/services/profile/store";
import { TarotCardFace } from "@/services/tarot/tarot-card-face";
import { useTarot } from "@/services/tarot/use-tarot";
import { Button } from "@/shared/ui/kit";
import { Text } from "@/shared/ui/text";

export function TarotTile({ className }: { className?: string }) {
  const date = useAtomValue(selectedDateAtom);
  const { existing, openDialog, resetWithConfitm } = useTarot(date);

  return (
    <Tile className={className} title="Таро" icon={<Galaxy className="h-4 w-4" />} entertainment>
      <Tile.Content className="items-center gap-3 text-center">
        <button
          type="button"
          onClick={openDialog}
          className="group w-40 rounded-xl transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          aria-label={existing ? "Увеличить карту" : "Выбрать карту"}
        >
          <div className="aspect-3/5 w-40">
            <TarotCardFace card={existing} faceUp={Boolean(existing)} />
          </div>
        </button>
        {existing ? (
          <div>
            <Text variant="dashboard-tile-title">{existing.name}</Text>
            <Text variant="muted" size="sm" className="mx-auto mt-1 max-w-xs leading-relaxed">
              {existing.description}
            </Text>
          </div>
        ) : (
          <Text variant="muted" size="sm" className="mx-auto max-w-xs leading-relaxed">
            Выберите карту, чтобы узнать, что вас ждёт
          </Text>
        )}
      </Tile.Content>
      <Tile.Footer>
        {existing ? (
          <Button variant="ghost" size="sm" onClick={resetWithConfitm}>
            <RotateCcw />
            Сбросить результат
          </Button>
        ) : (
          <Button onClick={openDialog}>
            <Galaxy />
            Выбрать карту
          </Button>
        )}
      </Tile.Footer>
    </Tile>
  );
}
