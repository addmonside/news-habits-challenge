import { useAtomValue } from "jotai";
import { Header } from "@/app/layout/header";
import { DiceTile } from "@/features/dashboard/tiles/dice-tile";
import { HabitsTile } from "@/features/dashboard/tiles/habits-tile";
import { HoroscopeTile } from "@/features/dashboard/tiles/horoscope-tile";
import { NewsTile } from "@/features/dashboard/tiles/news-tile";
import { TarotTile } from "@/features/dashboard/tiles/tarot-tile";
import { profileAtom } from "@/services/profile/store";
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
    <div className="relative min-h-screen">
      <Header />
      <PageLayout>
        <PageLayout.Header
          title={`${greeting()}\n${firstName ? `, ${firstName}` : ""}`}
          description="Вот ваш день: привычки, новости по интересам и немного вдохновения."
        />
        <PageLayout.Content variant="dashboard">
          <div className="md:col-span-2 lg:col-span-6">
            <NewsTile />
          </div>
          <div className="md:col-span-1 lg:col-span-4">
            <HabitsTile />
          </div>
          <div className="md:col-span-1 lg:col-span-4">
            <HoroscopeTile />
          </div>
          <div className="lg:col-span-3">
            <TarotTile />
          </div>
          <div className="lg:col-span-3">
            <DiceTile />
          </div>
        </PageLayout.Content>
      </PageLayout>
    </div>
  );
}
