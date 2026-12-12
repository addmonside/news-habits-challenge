import { Sparkles } from "lucide-react";
import { DatePicker } from "@/features/calendar/date-picker";
import { Text } from "@/shared/ui/text";
import { ProfileAvatar } from "@/services/profile";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-soft">
          <Sparkles className="h-5 w-5" />
        </span>
        <Text variant="header-title" className="hidden sm:block">
          Мой день
        </Text>
        <DatePicker />
        <div className="ml-auto flex items-center gap-2">
          <ProfileAvatar />
        </div>
      </div>
    </header>
  );
}
