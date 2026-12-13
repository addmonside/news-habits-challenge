import type { ComponentType } from "react";
import { DiceGameDialog } from "@/services/dice/dice-game-dialog";
import { NewsAdaptationDialog } from "@/services/news/news-adaptation/adaptation-dialog";
import { ProfileDialog } from "@/services/profile/profile-dialog";
import { TarotChoiceDialog } from "@/services/tarot/tarot-choice-dialog";
import { ConfirmPopup } from "./confirm-popup";
import type { PopupComponentProps, PopupName } from "./popup.types";

type PopupRegistry = {
  [N in PopupName]: ComponentType<PopupComponentProps<N>>;
};

/**
 * Все попапы приложения. Реестр импортирует диалоги прямыми путями,
 * а не через index.ts сервисов: так profile-index → profile-avatar → popup
 * не замыкается в цикл.
 */
export const POPUP_REGISTRY: PopupRegistry = {
  profile: ({ onClose }) => <ProfileDialog onClose={onClose} />,
  "news-adaptation": ({ onClose }) => <NewsAdaptationDialog onClose={onClose} />,
  "tarot-choice": ({ params, onClose }) => (
    <TarotChoiceDialog
      cards={params.cards}
      pickedCard={params.pickedCard}
      onPick={params.onPick}
      onClose={onClose}
    />
  ),
  "dice-game": ({ params, onClose }) =>
    params.value === undefined ? (
      <DiceGameDialog onRoll={params.onRoll} onClose={onClose} />
    ) : (
      <DiceGameDialog value={params.value} onClose={onClose} />
    ),
  confirm: ({ params, onClose }) => <ConfirmPopup {...params} onClose={onClose} />,
};
