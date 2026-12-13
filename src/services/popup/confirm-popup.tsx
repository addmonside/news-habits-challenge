import { Button, Dialog } from "@/shared/ui/kit";
import type { ConfirmPopupParams } from "./popup.types";

type ConfirmPopupProps = ConfirmPopupParams & {
  onClose: () => void;
};

export function ConfirmPopup({
  title,
  description,
  confirmLabel = "Подтвердить",
  cancelLabel = "Отмена",
  destructive = false,
  onConfirm,
  onClose,
}: ConfirmPopupProps) {
  return (
    <Dialog open onClose={onClose} title={title} description={description}>
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button
          variant={destructive ? "destructive" : "default"}
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
