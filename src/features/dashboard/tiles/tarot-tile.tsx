import { useAtomValue, useSetAtom } from "jotai";
import { RotateCcw, Sparkles } from "lucide-react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { usePopup } from "@/services/popup";
import { selectedDateAtom } from "@/services/profile/store";
import { drawTarotAtom, resetTarotAtom, tarotAtom } from "@/services/tarot/store";
import { TarotCardFace } from "@/services/tarot/tarot-card-face";
import { getTarotCard, TAROT_CARDS, type TarotCard } from "@/shared/model/tarot-cards";
import { Button, Empty } from "@/shared/ui/kit";

function pickRandom(count: number): TarotCard[] {
  const arr = [...TAROT_CARDS];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

export function TarotTile() {
  const date = useAtomValue(selectedDateAtom);
  const tarot = useAtomValue(tarotAtom);
  const drawTarot = useSetAtom(drawTarotAtom);
  const resetTarot = useSetAtom(resetTarotAtom);
  const { openPopup: openChoice } = usePopup("tarot-choice");
  const { openPopup: openCard } = usePopup("tarot-card");
  const { openPopup: openConfirm } = usePopup("confirm");
  const existing = tarot[date] ? getTarotCard(tarot[date].cardId) : undefined;

  function startChoosing() {
    openChoice({
      cards: pickRandom(3),
      onPick: (cardId) => drawTarot({ date, cardId }),
    });
  }

  function handleReset() {
    resetTarot(date);
  }

  return (
    <Tile title="Таро" icon={<Sparkles className="h-4 w-4" />} entertainment>
      {existing ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={() => openCard({ card: existing })}
            className="group w-40 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-xl"
            aria-label="Увеличить карту"
          >
            <div className="aspect-3/5 w-40">
              <TarotCardFace card={existing} faceUp />
            </div>
          </button>
          <div>
            <p className="font-semibold text-ink">{existing.name}</p>
            <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-ink-muted">
              {existing.description}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              openConfirm({
                title: "Сбросить результат?",
                description: "Выбранная карта на этот день будет удалена. Можно вытянуть новую.",
                confirmLabel: "Сбросить",
                destructive: true,
                onConfirm: handleReset,
              })
            }
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить результат
          </Button>
        </div>
      ) : (
        <Empty
          icon={<Sparkles className="h-6 w-6" />}
          title="Выберите карту, чтобы узнать, что вас ждёт"
          action={
            <Button onClick={startChoosing} size="sm">
              Выбрать карту
            </Button>
          }
        />
      )}
    </Tile>
  );
}
