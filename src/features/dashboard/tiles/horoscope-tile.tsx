import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { MoonStar, Sparkles } from "lucide-react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { formatDateLong } from "@/shared/lib/date";
import { zodiacSignFromDateKey } from "@/services/horoscope/zodiac";
import { profileAtom, selectedDateAtom } from "@/services/profile/store";
import { fetchHoroscope } from "@/shared/api/horoscope";
import { Empty, Skeleton } from "@/shared/ui/kit";

const SILENCE = "Звёзды молчат: эту информацию предпочли скрыть от вас.";

export function HoroscopeTile() {
  const profile = useAtomValue(profileAtom);
  const selectedDate = useAtomValue(selectedDateAtom);
  const birthDate = profile?.birthDate ?? null;
  const sign = birthDate ? zodiacSignFromDateKey(birthDate) : null;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["horoscope", sign?.id ?? "none", selectedDate],
    queryFn: async () => (sign ? fetchHoroscope(sign.id, selectedDate) : null),
    enabled: sign !== null,
    staleTime: 1000 * 60 * 60,
  });

  return (
    <Tile title="Гороскоп дня" icon={<MoonStar className="h-4 w-4" />} entertainment>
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
          <span className="inline-flex items-center gap-1 text-xs text-ink-subtle">
            <Sparkles className="h-3.5 w-3.5" />
            {sign.symbol} {sign.name} · {formatDateLong(selectedDate)}
          </span>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-lg text-accent">
              {sign.symbol}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{sign.name}</p>
              <p className="text-xs text-ink-subtle">{formatDateLong(selectedDate)}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-ink">{data.text}</p>
        </div>
      )}
    </Tile>
  );
}
