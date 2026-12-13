import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { selectedDateAtom } from "@/services/profile/store";
import { fetchHoroscope } from "@/shared/api/horoscope";
import { zodiacSignAtom } from "./store";

const ONE_HOUR = 1000 * 60 * 60;

/** Гороскоп на выбранную дату для знака из профиля. */
export function useHoroscope() {
  const sign = useAtomValue(zodiacSignAtom);
  const date = useAtomValue(selectedDateAtom);

  return useQuery({
    queryKey: ["horoscope", sign?.id ?? "none", date],
    queryFn: () => (sign ? fetchHoroscope(sign.id, date) : null),
    enabled: sign !== null,
    staleTime: ONE_HOUR,
  });
}
