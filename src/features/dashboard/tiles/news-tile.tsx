import { useAtomValue } from "jotai";
import { Newspaper, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Tile } from "@/features/dashboard/tiles/tile";
import {
  NewsListEmpty,
  NewsListSkeleton,
  NewsListItem,
  useNewsList,
} from "@/services/news/news-list";
import { profileAtom } from "@/services/profile/store";
import { Button } from "@/shared/ui/kit";
import { scoreNews } from "@/services/news/news-adaptation/adaptation";
import { NewsAdaptationDialog } from "@/services/news/news-adaptation/adaptation-dialog";
import { useNewsVote, useNewsVoteFeedback } from "@/services/news/news-vote";

export function NewsTile() {
  const profile = useAtomValue(profileAtom);
  const { handleVote } = useNewsVote();
  const { newsFeedback, getNewsFeedbackById } = useNewsVoteFeedback();
  const { data, isLoading, isError, refetch, isFetching } = useNewsList();
  const [adaptationOpen, setAdaptationOpen] = useState(false);

  const interests = profile?.interests ?? [];
  const scored = useMemo(
    () => (data ? scoreNews(data, interests, newsFeedback) : []),
    [data, interests, newsFeedback],
  );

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
        <NewsListSkeleton className="space-y-3" />
      ) : isError ? (
        <NewsListEmpty
          variant="error"
          action={
            <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
              Повторить
            </Button>
          }
        />
      ) : scored.length === 0 ? (
        <NewsListEmpty />
      ) : (
        <ul className="max-h-110 space-y-2 overflow-y-auto pr-1">
          {scored.slice(0, 15).map((item) => {
            const userInterest =
              interests.length > 0
                ? item.topics.find((topic) => interests.includes(topic))
                : undefined;
            return (
              <NewsListItem
                key={item.id}
                item={item}
                feedback={getNewsFeedbackById(item.id)}
                userInterest={userInterest}
                onVote={handleVote}
              />
            );
          })}
        </ul>
      )}

      <NewsAdaptationDialog open={adaptationOpen} onClose={() => setAdaptationOpen(false)} />
    </Tile>
  );
}
