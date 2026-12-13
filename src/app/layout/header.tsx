import { Sparkles } from "lucide-react";
import { DatePicker } from "@/features/calendar/date-picker";
import { ProfileAvatar } from "@/services/profile";
import { AppLayout } from "@/shared/ui/app-layout";
import { Text } from "@/shared/ui/text";

export function Header() {
  return (
    <AppLayout.Header>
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
    </AppLayout.Header>
  );
}
