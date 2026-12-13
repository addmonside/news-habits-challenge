import { ThumbsDown, ThumbsUp } from "lucide-react";
import type { NewsFeedback, NewsVote } from "@/shared/model/types";
import { VoteButton } from "./news-vote-button";

export function NewsVoteBar({
  id,
  topics,
  feedback,
  onVote,
}: {
  id: string;
  topics: string[];
  feedback?: NewsFeedback;
  onVote: (id: string, topics: string[], vote: NewsVote) => void;
}) {
  return (
    <span className="flex shrink-0 gap-0.5">
      <VoteButton
        label="Интересно"
        tone="success"
        active={feedback?.vote === "interesting"}
        onClick={() => onVote(id, topics, "interesting")}
      >
        <ThumbsUp className="h-3.5 w-3.5" />
      </VoteButton>
      <VoteButton
        label="Не интересно"
        tone="error"
        active={feedback?.vote === "not-interesting"}
        onClick={() => onVote(id, topics, "not-interesting")}
      >
        <ThumbsDown className="h-3.5 w-3.5" />
      </VoteButton>
    </span>
  );
}
