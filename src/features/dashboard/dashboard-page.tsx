import { useAtomValue } from "jotai";
import { Header } from "@/app/layout/header";
import { AffirmationTile } from "@/features/dashboard/tiles/affirmation-tile";
import { CalendarTile } from "@/features/dashboard/tiles/calendar-tile";
import { DiceTile } from "@/features/dashboard/tiles/dice-tile";
import { HabitsTile } from "@/features/dashboard/tiles/habits-tile";
import { HoroscopeTile } from "@/features/dashboard/tiles/horoscope-tile";
import { NewsTile } from "@/features/dashboard/tiles/news-tile";
import { TarotTile } from "@/features/dashboard/tiles/tarot-tile";
import { profileAtom } from "@/services/profile/store";
import { AppLayout } from "@/shared/ui/app-layout";
import { PageLayout } from "@/shared/ui/page-layout";

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 5) return "Доброй ночи";
  if (hour < 12) return "Доброе утро";
  if (hour < 18) return "Добрый день";
  return "Добрый вечер";
}

export function DashboardPage() {
  const profile = useAtomValue(profileAtom);
  const firstName = profile?.name?.trim().split(/\s+/)[0];

  return (
    <AppLayout>
      <Header />
      <AppLayout.Content>
        <PageLayout>
          <PageLayout.Header
            title={`${greeting()}${firstName ? `, ${firstName}` : ""}`}
            description="Вот ваш день: привычки, новости по интересам и немного вдохновения."
          />
          <PageLayout.Content variant="dashboard">
            <NewsTile className="md:col-span-2 lg:col-span-8" />
            <HabitsTile className="md:col-span-1 lg:col-span-4" />
            <CalendarTile className="md:col-span-1 lg:col-span-4" />
            <HoroscopeTile className="md:col-span-1 lg:col-span-4" />
            <AffirmationTile className="md:col-span-1 lg:col-span-4" />
            <TarotTile className="md:col-span-1 lg:col-span-6" />
            <DiceTile className="md:col-span-1 lg:col-span-6" />
          </PageLayout.Content>
        </PageLayout>
      </AppLayout.Content>
    </AppLayout>
  );
}
