import { atomWithStorage, createJSONStorage } from "jotai/utils";

/** Общие опции: значения подгружаются из хранилища при инициализации. */
const storageOptions = { getOnInit: true } as const;

/** Атом, сохраняемый в `localStorage`. */
export function localAtom<T>(key: string, initialValue: T) {
  return atomWithStorage<T>(
    key,
    initialValue,
    createJSONStorage<T>(() => localStorage),
    storageOptions,
  );
}

/** Атом, сохраняемый в `sessionStorage`. */
export function sessionAtom<T>(key: string, initialValue: T) {
  return atomWithStorage<T>(
    key,
    initialValue,
    createJSONStorage<T>(() => sessionStorage),
    storageOptions,
  );
}
