import { useAtomValue } from "jotai";
import { Newspaper, SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";
import { Tile } from "@/features/dashboard/tiles/tile";
import { scoreNews } from "@/services/news/news-adaptation/adaptation";
import {
  NewsListEmpty,
  NewsListItem,
  NewsListSkeleton,
  useNewsList,
} from "@/services/news/news-list";
import { useNewsVote, useNewsVoteFeedback } from "@/services/news/news-vote";
import { usePopup } from "@/services/popup";
import { profileAtom } from "@/services/profile/store";
import { Button } from "@/shared/ui/kit";

export function NewsTile({ className }: { className?: string }) {
  const profile = useAtomValue(profileAtom);
  const { handleVote } = useNewsVote();
  const { newsFeedback, getNewsFeedbackById } = useNewsVoteFeedback();
  const { data, isLoading, isError, refetch, isFetching } = useNewsList();
  const { openPopup } = usePopup("news-adaptation");

  const interests = profile?.interests ?? [];
  const scored = useMemo(
    () => (data ? scoreNews(data, interests, newsFeedback) : []),
    [data, interests, newsFeedback],
  );

  return (
    <Tile
      className={className}
      title="Новости"
      icon={<Newspaper className="h-4 w-4" />}
      action={
        <Button variant="ghost" size="sm" onClick={openPopup} className="h-8 gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Адаптация
        </Button>
      }
    >
      <Tile.Content>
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
          <ul className="space-y-2 pr-1">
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
                  reasons={item.reasons}
                  onVote={handleVote}
                />
              );
            })}
          </ul>
        )}
      </Tile.Content>
    </Tile>
  );
}
