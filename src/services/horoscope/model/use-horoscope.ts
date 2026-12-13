import { useQuery } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import { profileZodiacSignAtom, selectedDateAtom } from "@/services/profile/store";
import { fetchHoroscope } from "../api/horoscope";

const ONE_HOUR = 1000 * 60 * 60;

/** Гороскоп на выбранную дату для знака из профиля. */
export function useHoroscope() {
  const sign = useAtomValue(profileZodiacSignAtom);
  const date = useAtomValue(selectedDateAtom);

  return useQuery({
    queryKey: ["horoscope", sign?.id ?? "none", date],
    queryFn: () => (sign ? fetchHoroscope(sign.id, date) : null),
    enabled: sign !== null,
    staleTime: ONE_HOUR,
  });
}
