import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/utils";
import type { TarotCard } from "@/shared/model/tarot-cards";
import { Dialog } from "@/shared/ui/kit";
import { TarotCardFace } from "./tarot-card-face";

export function TarotChoiceDialog({
  cards,
  onPick,
  onClose,
}: {
  cards: TarotCard[];
  onPick: (cardId: string) => void;
  onClose: () => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function handlePick(cardId: string) {
    if (picked) return;
    setPicked(cardId);
    timeoutRef.current = window.setTimeout(() => {
      onPick(cardId);
      onClose();
    }, 800);
  }

  return (
    <Dialog
      open
      onClose={onClose}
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
            className="perspective-1000 aspect-3/5 w-28 focus-visible:outline-none"
            aria-label={`Карта ${card.name}`}
          >
            <div className={cn("flip-inner", picked === card.id && "flipped")}>
              <div className="flip-face">
                <TarotCardFace />
              </div>
              <div className="flip-face flip-back">
                <TarotCardFace card={card} faceUp />
              </div>
            </div>
          </button>
        ))}
      </div>
    </Dialog>
  );
}
