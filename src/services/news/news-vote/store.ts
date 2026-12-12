import { atom } from "jotai";
import { localAtom } from "@/shared/lib/atom-storage";
import type { NewsFeedback, NewsVote } from "@/shared/model/types";

/** Стор оценок новостей для адаптации (Jotai, localStorage). */

/** id новости -> оценка (голос + темы) — localStorage. */
export const newsFeedbackAtom = localAtom<Record<string, NewsFeedback>>("newsFeedback", {});

export const voteNewsAtom = atom(
  null,
  (_get, set, payload: { newsId: string; vote: NewsVote; topics: string[] }) => {
    set(newsFeedbackAtom, (prev) => ({
      ...prev,
      [payload.newsId]: { vote: payload.vote, topics: payload.topics },
    }));
  },
);

export const resetAdaptationAtom = atom(null, (_get, set) => {
  set(newsFeedbackAtom, {});
});
