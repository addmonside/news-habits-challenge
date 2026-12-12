import { useAtomValue } from "jotai";
import { profileAtom } from "./store";
import { useState } from "react";
import { Avatar } from "@/shared/ui/kit";
import { ProfileDialog } from "./profile-dialog";

export function ProfileAvatar() {
  const profile = useAtomValue(profileAtom);
  const [profileOpen, setProfileOpen] = useState(false);
  const name = profile?.name?.trim();

  return (
    <>
      <button
        type="button"
        onClick={() => setProfileOpen(true)}
        aria-label="Открыть профиль"
        className="rounded-full ring-accent/40 transition focus-visible:outline-none focus-visible:ring-2"
      >
        <Avatar name={name || "Гость"} />
      </button>
      <ProfileDialog open={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
