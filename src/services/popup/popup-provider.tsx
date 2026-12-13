import {
  type ComponentType,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { PopupComponentProps, PopupEntry, PopupName, PopupParamsMap } from "./popup.types";
import { PopupContext } from "./popup-context";
import { POPUP_REGISTRY } from "./popup-registry";

function PopupInstance({ entry, onClose }: { entry: PopupEntry; onClose: () => void }) {
  const Component = POPUP_REGISTRY[entry.name] as ComponentType<PopupComponentProps<PopupName>>;
  return <Component params={entry.params} onClose={onClose} />;
}

/**
 * Хранит стек попапов и рендерит их через реестр.
 * Состояние живёт только в памяти: попапы не переживают перезагрузку.
 */
export function PopupProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<PopupEntry[]>([]);
  const nextId = useRef(0);

  const open = useCallback(<N extends PopupName>(name: N, params: PopupParamsMap[N]) => {
    const id = nextId.current++;
    setStack((prev) => [...prev, { id, name, params } as PopupEntry]);
  }, []);

  const close = useCallback((name: PopupName) => {
    setStack((prev) => {
      for (let index = prev.length - 1; index >= 0; index--) {
        if (prev[index].name === name) {
          return [...prev.slice(0, index), ...prev.slice(index + 1)];
        }
      }
      return prev;
    });
  }, []);

  const remove = useCallback((id: number) => {
    setStack((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  useEffect(() => {
    if (stack.length === 0) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Dialog сам слушает Escape на document в фазе всплытия.
      // В capture-фазе гасим событие, чтобы закрылся только верхний попап стека.
      event.stopImmediatePropagation();
      setStack((prev) => prev.slice(0, -1));
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [stack.length]);

  const value = useMemo(() => ({ stack, open, close }), [stack, open, close]);

  return (
    <PopupContext.Provider value={value}>
      {children}
      {stack.map((entry) => (
        <PopupInstance key={entry.id} entry={entry} onClose={() => remove(entry.id)} />
      ))}
    </PopupContext.Provider>
  );
}
