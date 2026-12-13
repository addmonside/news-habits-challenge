import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider as JotaiProvider } from "jotai";
import type { ReactNode } from "react";
import { PopupProvider } from "@/services/popup";
import { ToastProvider } from "@/shared/ui/kit";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 30,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <JotaiProvider>
        <ToastProvider>
          <PopupProvider>{children}</PopupProvider>
        </ToastProvider>
      </JotaiProvider>
    </QueryClientProvider>
  );
}
