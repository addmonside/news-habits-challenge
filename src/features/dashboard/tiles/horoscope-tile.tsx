import { useAtomValue } from "jotai";
import { MoonStar } from "lucide-react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { useHoroscope } from "@/services/horoscope";
import { profileZodiacSignAtom } from "@/services/profile/store";
import { Empty, Skeleton } from "@/shared/ui/kit";

const SILENCE = "Звёзды молчат: эту информацию предпочли скрыть от вас.";

export function HoroscopeTile({ className }: { className?: string }) {
  const sign = useAtomValue(profileZodiacSignAtom);
  const { data, isLoading, isError } = useHoroscope();

  return (
    <Tile
      className={className}
      title="Гороскоп дня"
      icon={<MoonStar className="h-4 w-4" />}
      entertainment
    >
      <Tile.Content>
        {!sign ? (
          <Empty
            icon={<MoonStar className="h-6 w-6" />}
            title="Укажите дату рождения"
            description="Добавьте дату рождения в профиле, чтобы узнать свой знак и гороскоп на день."
          />
        ) : isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : isError || !data ? (
          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-ink-muted">{SILENCE}</p>
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-ink">{data.text}</p>
        )}
      </Tile.Content>
      {sign && (
        <Tile.Footer className="flex flex-col gap-1">
          <span className="flex items-center justify-center rounded-xl bg-accent-soft text-3xl text-accent">
            {sign.symbol}
          </span>
          <p className="text-sm font-semibold text-ink">{sign.name}</p>
        </Tile.Footer>
      )}
    </Tile>
  );
}
