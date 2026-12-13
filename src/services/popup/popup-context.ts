import { createContext } from "react";
import type { PopupEntry, PopupName, PopupParamsMap } from "./popup.types";

export interface PopupContextValue {
  stack: PopupEntry[];
  open: <N extends PopupName>(name: N, params: PopupParamsMap[N]) => void;
  close: (name: PopupName) => void;
}

export const PopupContext = createContext<PopupContextValue | null>(null);
