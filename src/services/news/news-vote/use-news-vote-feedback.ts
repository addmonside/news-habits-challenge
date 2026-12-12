import { useAtomValue } from "jotai";
import { newsFeedbackAtom } from "./store";
import { useCallback } from "react";

export function useNewsVoteFeedback() {
  const newsFeedback = useAtomValue(newsFeedbackAtom);
  const getNewsFeedbackById = useCallback((id: string) => newsFeedback[id], [newsFeedback]);
  return { newsFeedback, getNewsFeedbackById };
}
