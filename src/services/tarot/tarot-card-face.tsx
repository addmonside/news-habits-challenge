import { cn } from "@/shared/lib/utils";
import { type TarotCard, tarotImagePath } from "@/shared/model/tarot-cards";

/** Лицо карты Таро: рубашка или изображение, если карта уже открыта. */
export function TarotCardFace({
  card,
  faceUp = false,
  className,
}: {
  card?: TarotCard;
  faceUp?: boolean;
  className?: string;
}) {
  if (!faceUp || !card) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-accent/40 bg-linear-to-br from-accent to-accent-hover shadow-soft">
        <span className="text-2xl text-white/80">✦</span>
      </div>
    );
  }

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
