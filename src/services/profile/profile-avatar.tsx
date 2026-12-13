import { useAtomValue } from "jotai";
import { usePopup } from "@/services/popup";
import { Avatar } from "@/shared/ui/kit";
import { profileAtom } from "./store";

export function ProfileAvatar() {
  const profile = useAtomValue(profileAtom);
  const { openPopup } = usePopup("profile");
  const name = profile?.name?.trim();

  return (
    <button
      type="button"
      onClick={openPopup}
      aria-label="Открыть профиль"
      className="rounded-full ring-accent/40 transition focus-visible:outline-none focus-visible:ring-2"
    >
      <Avatar name={name || "Гость"} />
    </button>
  );
}
