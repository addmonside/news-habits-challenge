import { useAtomValue, useSetAtom } from "jotai";
import { RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { selectedDateAtom } from "@/services/profile/store";
import { drawTarotAtom, resetTarotAtom, tarotAtom } from "@/services/tarot/store";
import { cn } from "@/shared/lib/utils";
import {
  getTarotCard,
  TAROT_CARDS,
  type TarotCard,
  tarotImagePath,
} from "@/shared/model/tarot-cards";
import { Button, Dialog, Empty } from "@/shared/ui/kit";

function pickRandom(count: number): TarotCard[] {
  const arr = [...TAROT_CARDS];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, count);
}

function CardBack() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-xl border border-accent/40 bg-gradient-to-br from-accent to-accent-hover shadow-soft">
      <span className="text-2xl text-white/80">✦</span>
    </div>
  );
}

function CardFront({ card, className }: { card: TarotCard; className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-border-strong bg-white p-1.5",
        className,
      )}
    >
      <img src={tarotImagePath(card.id)} alt={card.name} className="h-full w-full object-contain" />
    </div>
  );
}

export function TarotTile() {
  const date = useAtomValue(selectedDateAtom);
  const tarot = useAtomValue(tarotAtom);
  const drawTarot = useSetAtom(drawTarotAtom);
  const resetTarot = useSetAtom(resetTarotAtom);
  const existing = tarot[date] ? getTarotCard(tarot[date].cardId) : undefined;

  const [choosing, setChoosing] = useState(false);
  const [cards, setCards] = useState<TarotCard[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [enlarge, setEnlarge] = useState<TarotCard | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  function startChoosing() {
    setCards(pickRandom(3));
    setPicked(null);
    setChoosing(true);
  }

  function handlePick(cardId: string) {
    if (picked) return;
    setPicked(cardId);
    window.setTimeout(() => {
      drawTarot({ date, cardId });
      setChoosing(false);
      setPicked(null);
    }, 800);
  }

  return (
    <Tile title="Таро" icon={<Sparkles className="h-4 w-4" />} entertainment>
      {existing ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={() => setEnlarge(existing)}
            className="group w-40 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-xl"
            aria-label="Увеличить карту"
          >
            <div className="aspect-[3/5] w-40">
              <CardFront card={existing} />
            </div>
          </button>
          <div>
            <p className="font-semibold text-ink">{existing.name}</p>
            <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-ink-muted">
              {existing.description}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setConfirmReset(true)}>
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

      <Dialog
        open={choosing}
        onClose={() => setChoosing(false)}
        title="Выбор карты"
        description="Экран затемняется, появляются три карты рубашкой вверх. Выберите одну."
        className="max-w-lg"
      >
        <div className="flex justify-center gap-4">
          {cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handlePick(card.id)}
              disabled={picked !== null}
              className="perspective-1000 aspect-[3/5] w-28 focus-visible:outline-none"
              aria-label={`Карта ${card.name}`}
            >
              <div className={cn("flip-inner", picked === card.id && "flipped")}>
                <div className="flip-face">
                  <CardBack />
                </div>
                <div className="flip-face flip-back">
                  <CardFront card={card} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </Dialog>

      <Dialog open={enlarge !== null} onClose={() => setEnlarge(null)} title={enlarge?.name}>
        {enlarge ? (
          <div className="flex flex-col items-center gap-4">
            <div className="aspect-3/5 w-56">
              <CardFront card={enlarge} />
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">{enlarge.description}</p>
          </div>
        ) : null}
      </Dialog>

      <Dialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Сбросить результат?"
        description="Выбранная карта на этот день будет удалена. Можно вытянуть новую."
      >
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setConfirmReset(false)}>
            Отмена
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              resetTarot(date);
              setConfirmReset(false);
            }}
          >
            Сбросить
          </Button>
        </div>
      </Dialog>
    </Tile>
  );
}
