import { useQuery } from "@tanstack/react-query";
import { fetchNews } from "@/shared/api/news";

export function useNewsList() {
  return useQuery({
    queryKey: ["news"],
    queryFn: fetchNews,
    staleTime: 1000 * 60 * 30,
  });
}
