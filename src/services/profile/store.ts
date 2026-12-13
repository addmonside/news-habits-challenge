import { atom } from "jotai";
import { localAtom, sessionAtom } from "@/shared/lib/atom-storage";
import { isValidDateKey, todayKey } from "@/shared/lib/date";
import type { Profile } from "@/shared/model/types";
import { getAge, zodiacSignFromDateKey } from "./zodiac";

/**
 * Стор профиля (Jotai): выбранная дата и информация о пользователе.
 * - `selectedDateAtom` — sessionStorage;
 * - `profileAtom` — localStorage.
 */

/** Выбранная дата — sessionStorage (живёт до закрытия вкладки). */
export const selectedDateAtom = sessionAtom("selectedDate", todayKey());

/** Профиль (имя, дата рождения, интересы) — localStorage. */
export const profileAtom = localAtom<Profile | null>("profile", null);

/** Дата рождения из профиля или `null`, если она не указана. */
export const birthDateAtom = atom((get) => get(profileAtom)?.birthDate ?? null);
export const profileAgeAtom = atom((get) => {
  const birthDate = get(birthDateAtom);
  return birthDate ? getAge(birthDate, todayKey()) : null;
});
export const profileZodiacSignAtom = atom((get) => {
  const birthDate = get(birthDateAtom);
  if (!birthDate || !isValidDateKey(birthDate)) return null;
  return zodiacSignFromDateKey(birthDate);
});
