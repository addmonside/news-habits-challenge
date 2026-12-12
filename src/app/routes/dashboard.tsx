import { Header } from "@/app/layout/header";
import { useAppStore } from "@/app/store";
import { CalendarTile } from "@/features/calendar/CalendarTile";
import { DiceTile } from "@/features/dice/DiceTile";
import { HabitsTile } from "@/features/habits/HabitsTile";
import { HoroscopeTile } from "@/features/horoscope/HoroscopeTile";
import { NewsTile } from "@/features/news/NewsTile";
import { TarotTile } from "@/features/tarot/TarotTile";
import { ZodiacBackground } from "@/shared/ui/zodiac-background";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Доброй ночи";
  if (hour < 12) return "Доброе утро";
  if (hour < 18) return "Добрый день";
  return "Добрый вечер";
}

export function DashboardPage() {
  const { state } = useAppStore();
  const firstName = state.profile?.name?.trim().split(/\s+/)[0];

  return (
    <div className="relative min-h-screen">
      <ZodiacBackground />
      <Header />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            {greeting()}
            {firstName ? `, ${firstName}` : ""}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Вот ваш день: привычки, новости по интересам и немного вдохновения.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          <div className="md:col-span-2 lg:col-span-4">
            <CalendarTile />
          </div>
          <div className="md:col-span-1 lg:col-span-4">
            <HabitsTile />
          </div>
          <div className="md:col-span-1 lg:col-span-4">
            <HoroscopeTile />
          </div>

          <div className="md:col-span-2 lg:col-span-6">
            <NewsTile />
          </div>
          <div className="lg:col-span-3">
            <TarotTile />
          </div>
          <div className="lg:col-span-3">
            <DiceTile />
          </div>
        </div>
      </main>
    </div>
  );
}
