import type { TarotCard } from "@/shared/model/tarot-cards";

/** Параметры универсального диалога подтверждения. */
export interface ConfirmPopupParams {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
}

/**
 * Карта «название попапа → параметры openPopup».
 * Название — единственный источник типизации: usePopup("profile") не примет аргументы,
 * а usePopup("tarot-choice") потребует передать колоду и обработчик. */
export interface PopupParamsMap {
  profile: undefined;
  "news-adaptation": undefined;
  /**
   * Либо игровой сценарий (выбор карты и сохранение по «Готово»),
   * либо просмотр уже выбранной карты сразу на последней стадии.
   */
  "tarot-choice":
    | {
        cards: TarotCard[];
        onPick: (cardId: string) => void;
        pickedCard?: undefined;
      }
    | {
        cards: TarotCard[];
        pickedCard: TarotCard;
        onPick?: undefined;
      };
  /**
   * Либо новая игра (результат сохраняется хуком в момент завершения),
   * либо просмотр уже сохранённого броска без повторной записи.
   */
  "dice-game":
    | {
        onRoll: (value: number) => void;
        value?: undefined;
      }
    | {
        value: number;
        onRoll?: undefined;
      };
  confirm: ConfirmPopupParams;
}

export type PopupName = keyof PopupParamsMap;

/** Запись в стеке: params сужается по name через discriminated union. */
export type PopupEntry = {
  [N in PopupName]: {
    id: number;
    name: N;
    params: PopupParamsMap[N];
  };
}[PopupName];

/** Пропсы, которые провайдер передаёт компоненту из реестра. */
export type PopupComponentProps<N extends PopupName> = {
  params: PopupParamsMap[N];
  onClose: () => void;
};
