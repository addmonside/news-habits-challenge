import { Flame } from "lucide-react";
import { Progress } from "@/shared/ui/kit";
import { Text } from "@/shared/ui/text";
import { useHabitsStats } from "./use-habits-stats";

export function HabitsStats({ date }: { date: string }) {
  const { done, total, percent, streakDays } = useHabitsStats(date);

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <Text variant="muted" size="xs">
          {done} из {total} выполнено
        </Text>
        {streakDays.length > 0 && (
          <Text variant="habits-stats-streak">
            <Flame />
            {streakDays}
          </Text>
        )}
      </div>
      <Progress value={percent} aria-label="Прогресс привычек за день" />
    </>
  );
}
