import type { NewsVote } from "@/shared/model/types";
import { useSetAtom } from "jotai";
import { voteNewsAtom } from "./store";
import { useToast } from "@/shared/ui/kit";
import { useCallback } from "react";

export function useNewsVote() {
  const { toast } = useToast();
  const voteNews = useSetAtom(voteNewsAtom);

  const handleVote = useCallback(
    (id: string, topics: string[], vote: NewsVote) => {
      voteNews({ newsId: id, vote, topics });
      toast({
        variant: "info",
        title: vote === "interesting" ? "Отмечено как интересное" : "Отмечено как неинтересное",
        description: "Подборка пересчитана с учётом оценки",
      });
    },
    [voteNews],
  );

  return { voteNews, handleVote };
}
