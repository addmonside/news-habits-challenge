import type { TarotCard } from "@/shared/model/tarot-cards";
import { Dialog } from "@/shared/ui/kit";
import { TarotCardFace } from "./tarot-card-face";

export function TarotCardDialog({ card, onClose }: { card: TarotCard; onClose: () => void }) {
  return (
    <Dialog open onClose={onClose} title={card.name}>
      <div className="flex flex-col items-center gap-4">
        <div className="aspect-3/5 w-56">
          <TarotCardFace card={card} faceUp />
        </div>
        <p className="text-sm leading-relaxed text-ink-muted">{card.description}</p>
      </div>
    </Dialog>
  );
}
