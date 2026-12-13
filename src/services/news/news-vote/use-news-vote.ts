import { useSetAtom } from "jotai";
import { useCallback } from "react";
import type { NewsVote } from "@/shared/model/types";
import { useToast } from "@/shared/ui/kit";
import { voteNewsAtom } from "./store";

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
    [voteNews, toast],
  );

  return { voteNews, handleVote };
}
