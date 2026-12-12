import { useAtomValue, useSetAtom } from "jotai";
import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { newsFeedbackAtom, resetAdaptationAtom } from "@/services/news/news-vote/store";
import { profileAtom } from "@/services/profile/store";
import { getInterestLabel } from "@/shared/model/interests";
import { Badge, Button, Dialog, Separator } from "@/shared/ui/kit";
import { topicWeightsFromFeedback } from "./adaptation";

export function NewsAdaptationDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const profile = useAtomValue(profileAtom);
  const newsFeedback = useAtomValue(newsFeedbackAtom);
  const resetAdaptation = useSetAtom(resetAdaptationAtom);
  const [confirming, setConfirming] = useState(false);

  const interests = profile?.interests ?? [];
  const weights = topicWeightsFromFeedback(newsFeedback);
  const feedbackEntries = Object.entries(weights);
  const hasFeedback = feedbackEntries.length > 0;

  function handleReset() {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    resetAdaptation();
    setConfirming(false);
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={() => {
        setConfirming(false);
        onClose();
      }}
      title="Адаптация подборки"
      description="Какие данные влияют на порядок новостей"
    >
      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-subtle">Интересы</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {interests.length === 0 ? (
              <span className="text-sm text-ink-muted">
                Интересы не выбраны — показывается общая лента
              </span>
            ) : (
              interests.map((id) => (
                <Badge key={id} variant="secondary">
                  {getInterestLabel(id)}
                </Badge>
              ))
            )}
          </div>
        </div>

        <Separator />

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-subtle">Ваши оценки</p>
          {hasFeedback ? (
            <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
              {feedbackEntries.map(([topic, weight]) => (
                <li key={topic} className="flex items-center gap-2">
                  <span className={weight > 0 ? "text-success" : "text-error"}>
                    {weight > 0 ? "↑" : "↓"}
                  </span>
                  <span>
                    «{getInterestLabel(topic)}» — вы отметили как{" "}
                    {weight > 0 ? "интересное" : "неинтересное"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-muted">
              Оценок пока нет — отметьте новости как «интересно» или «не интересно».
            </p>
          )}
        </div>

        <p className="rounded-xl bg-accent-softer p-3 text-xs text-ink-muted">
          Порядок новостей зависит от совпадения с интересами (+2 за тему) и от ваших оценок.
          Изменение интересов или сброс адаптации пересчитает подборку.
        </p>

        <div className="flex items-center justify-end gap-2">
          {confirming ? (
            <>
              <span className="text-sm font-medium text-error">Сбросить адаптацию?</span>
              <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
                Отмена
              </Button>
              <Button variant="destructive" size="sm" onClick={handleReset}>
                Сбросить
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" />
              Сбросить адаптацию
            </Button>
          )}
        </div>
      </div>
    </Dialog>
  );
}
