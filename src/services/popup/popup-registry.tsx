import type { ComponentType } from "react";
import { NewsAdaptationDialog } from "@/services/news/news-adaptation/adaptation-dialog";
import { ProfileDialog } from "@/services/profile/profile-dialog";
import { TarotCardDialog } from "@/services/tarot/tarot-card-dialog";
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
    <TarotChoiceDialog cards={params.cards} onPick={params.onPick} onClose={onClose} />
  ),
  "tarot-card": ({ params, onClose }) => <TarotCardDialog card={params.card} onClose={onClose} />,
  confirm: ({ params, onClose }) => <ConfirmPopup {...params} onClose={onClose} />,
};
