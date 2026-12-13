import { atom } from "jotai";
import { birthDateAtom } from "@/services/profile/store";
import { isValidDateKey } from "@/shared/lib/date";
import { zodiacSignFromDateKey } from "./zodiac";

/** Знак зодиака по дате рождения из профиля (или `null`). */
export const zodiacSignAtom = atom((get) => {
  const birthDate = get(birthDateAtom);
  if (!birthDate || !isValidDateKey(birthDate)) return null;
  return zodiacSignFromDateKey(birthDate);
});
