import { useAtomValue } from "jotai";
import { useCallback } from "react";
import { newsFeedbackAtom } from "./store";

export function useNewsVoteFeedback() {
  const newsFeedback = useAtomValue(newsFeedbackAtom);
  const getNewsFeedbackById = useCallback((id: string) => newsFeedback[id], [newsFeedback]);
  return { newsFeedback, getNewsFeedbackById };
}
