import { useCallback, useContext } from "react";
import type { PopupName, PopupParamsMap } from "./popup.types";
import { PopupContext } from "./popup-context";

type PopupOpenArgs<N extends PopupName> = PopupParamsMap[N] extends undefined
  ? []
  : [params: PopupParamsMap[N]];

/**
 * Открывает и закрывает попап по названию.
 * Аргументы openPopup автоматически выводятся из PopupParamsMap.
 */
export function usePopup<N extends PopupName>(name: N) {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error("usePopup must be used within PopupProvider");
  }

  const { open, close, stack } = context;

  const openPopup = useCallback(
    (...args: PopupOpenArgs<N>) => {
      open(name, args[0] as PopupParamsMap[N]);
    },
    [open, name],
  );

  const closePopup = useCallback(() => {
    close(name);
  }, [close, name]);

  return {
    openPopup,
    closePopup,
    isOpen: stack.some((entry) => entry.name === name),
  };
}
