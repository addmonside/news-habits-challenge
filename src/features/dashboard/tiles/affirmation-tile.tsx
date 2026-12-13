import { useAtomValue } from "jotai";
import { Quote, Sparkles } from "lucide-react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { dailyAffirmation } from "@/services/affirmation";
import { selectedDateAtom } from "@/services/profile/store";
import { formatDateLong } from "@/shared/lib/date";
import { Text } from "@/shared/ui/text";

export function AffirmationTile({ className }: { className?: string }) {
  const date = useAtomValue(selectedDateAtom);
  const affirmation = dailyAffirmation(date);

  return (
    <Tile
      className={className}
      title="Установка дня"
      icon={<Sparkles className="h-4 w-4" />}
      entertainment
    >
      <Tile.Content className="items-center justify-center gap-3 text-center">
        <Quote className="h-6 w-6 text-accent/70" aria-hidden="true" />
        <p className="max-w-xs text-lg leading-relaxed font-medium text-ink">«{affirmation}»</p>
      </Tile.Content>
      <Tile.Footer>
        <Text variant="muted" size="xs">
          Установка на {formatDateLong(date)}
        </Text>
      </Tile.Footer>
    </Tile>
  );
}
