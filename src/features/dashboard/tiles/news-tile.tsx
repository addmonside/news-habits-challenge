import { useAtomValue, useSetAtom } from "jotai";
import { Newspaper, SlidersHorizontal, ThumbsDown, ThumbsUp } from "lucide-react";
import { useMemo, useState } from "react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { relativeDayFromIso } from "@/services/date";
import { newsFeedbackAtom, voteNewsAtom } from "@/services/news/store";
import { profileAtom } from "@/services/profile/store";
import { cn } from "@/shared/lib/utils";
import { getInterestLabel } from "@/shared/model/interests";
import type { NewsVote } from "@/shared/model/types";
import { Badge, Button, Empty, Skeleton, useToast } from "@/shared/ui/kit";
import { scoreNews } from "../../../services/news/adaptation";
import { AdaptationDialog } from "../../../services/news/adaptation-dialog";
import { useNews } from "../../../services/news/use-news";

export function NewsTile() {
  const profile = useAtomValue(profileAtom);
  const newsFeedback = useAtomValue(newsFeedbackAtom);
  const voteNews = useSetAtom(voteNewsAtom);
  const { toast } = useToast();
  const { data, isLoading, isError, refetch, isFetching } = useNews();
  const [adaptationOpen, setAdaptationOpen] = useState(false);

  const interests = profile?.interests ?? [];
  const scored = useMemo(
    () => (data ? scoreNews(data, interests, newsFeedback) : []),
    [data, interests, newsFeedback],
  );

  function handleVote(id: string, topics: string[], vote: NewsVote) {
    voteNews({ newsId: id, vote, topics });
    toast({
      variant: "info",
      title: vote === "interesting" ? "Отмечено как интересное" : "Отмечено как неинтересное",
      description: "Подборка пересчитана с учётом оценки",
    });
  }

  return (
    <Tile
      title="Новости"
      icon={<Newspaper className="h-4 w-4" />}
      action={
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setAdaptationOpen(true)}
          className="h-8 gap-1.5"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Адаптация
        </Button>
      }
    >
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : isError ? (
        <Empty
          icon={<Newspaper className="h-6 w-6" />}
          title="Источник новостей недоступен"
          description="Не удалось загрузить новости. Проверьте соединение и попробуйте снова."
          action={
            <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
              Повторить
            </Button>
          }
        />
      ) : scored.length === 0 ? (
        <Empty
          icon={<Newspaper className="h-6 w-6" />}
          title="Пока пусто"
          description="Новостей пока нет — загляните позже."
        />
      ) : (
        <ul className="max-h-110 space-y-2 overflow-y-auto pr-1">
          {scored.slice(0, 15).map((item) => {
            const feedback = newsFeedback[item.id];
            const userInterest =
              interests.length > 0
                ? item.topics.find((topic) => interests.includes(topic))
                : undefined;
            return (
              <li
                key={item.id}
                className="group rounded-xl border border-border/60 bg-white/50 p-3 transition-colors hover:bg-white/80"
              >
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium leading-snug text-ink transition-colors hover:text-accent"
                  >
                    {item.title}
                  </a>
                  <span className="flex shrink-0 gap-0.5">
                    <button
                      type="button"
                      onClick={() => handleVote(item.id, item.topics, "interesting")}
                      aria-label="Интересно"
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                        feedback?.vote === "interesting"
                          ? "bg-success-soft text-success"
                          : "text-ink-subtle hover:bg-success-soft hover:text-success",
                      )}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVote(item.id, item.topics, "not-interesting")}
                      aria-label="Не интересно"
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                        feedback?.vote === "not-interesting"
                          ? "bg-error-soft text-error"
                          : "text-ink-subtle hover:bg-error-soft hover:text-error",
                      )}
                    >
                      <ThumbsDown className="h-3.5 w-3.5" />
                    </button>
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-ink-subtle">
                    {item.source}
                    {item.publishedAt ? ` · ${relativeDayFromIso(item.publishedAt)}` : ""}
                  </span>
                  <Badge variant={userInterest ? "secondary" : "muted"}>
                    {userInterest ? getInterestLabel(userInterest) : "Общая лента"}
                  </Badge>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <AdaptationDialog open={adaptationOpen} onClose={() => setAdaptationOpen(false)} />
    </Tile>
  );
}
