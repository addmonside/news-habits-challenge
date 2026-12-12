import { ThumbsDown, ThumbsUp } from "lucide-react";
import { relativeDayFromIso } from "@/shared/lib/date";
import { getInterestLabel } from "@/shared/model/interests";
import type { NewsFeedback, NewsItem, NewsVote } from "@/shared/model/types";
import { Badge } from "@/shared/ui/kit";
import { VoteButton } from "../news-vote/news-vote-button";
import { NewsVoteBar } from "../news-vote/news-vote-bar";

export interface NewsListItemProps {
  item: NewsItem;
  feedback?: NewsFeedback; /** Оценка пользователя, если новость уже отмечена. */
  userInterest?: string; /** Тема из интересов профиля, совпавшая с новостью. */
  onVote?: (id: string, topics: string[], vote: NewsVote) => void;
}

export function NewsListItem({ item, feedback, userInterest, onVote }: NewsListItemProps) {
  return (
    <li className="group rounded-xl border border-border/60 bg-white/50 p-3 transition-colors hover:bg-white/80">
      <div className="flex items-start justify-between gap-2">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium leading-snug text-ink transition-colors hover:text-accent"
        >
          {item.title}
        </a>
        {onVote && (
          <NewsVoteBar id={item.id} topics={item.topics} feedback={feedback} onVote={onVote} />
        )}
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
        <span className="text-2xs text-ink-subtle">
          {item.source}
          {item.publishedAt ? ` · ${relativeDayFromIso(item.publishedAt)}` : ""}
        </span>
        <Badge variant={userInterest ? "secondary" : "muted"}>
          {userInterest ? getInterestLabel(userInterest) : "Общая лента"}
        </Badge>
      </div>
    </li>
  );
}
