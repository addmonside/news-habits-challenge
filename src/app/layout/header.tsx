import { useAtomValue } from "jotai";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { DatePicker } from "@/features/calendar/date-picker";
import { ProfileDialog } from "@/services/profile/profile-dialog";
import { profileAtom } from "@/services/profile/store";
import { Avatar } from "@/shared/ui/kit";

export function Header() {
  const profile = useAtomValue(profileAtom);
  const [profileOpen, setProfileOpen] = useState(false);
  const name = profile?.name?.trim();

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-soft">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="truncate font-semibold tracking-tight text-ink">Мой день</span>
        </div>

        <div className="flex items-center gap-2">
          <DatePicker />
          <button
            type="button"
            onClick={() => setProfileOpen(true)}
            aria-label="Открыть профиль"
            className="rounded-full ring-accent/40 transition focus-visible:outline-none focus-visible:ring-2"
          >
            <Avatar name={name || "Гость"} />
          </button>
        </div>
      </div>

      <ProfileDialog open={profileOpen} onClose={() => setProfileOpen(false)} />
    </header>
  );
}
