import React, { useMemo } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function ReactQueryProvider({ children }) {
  const queryClient = useMemo(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes (data considered fresh)
            gcTime: 1000 * 60 * 15, // 15 minutes (garbage collection)
            retry: (failureCount, error) => {
              // don't retry on 401/403/404 errors
              if ([401, 403, 404].includes(error?.status)) return false;
              return failureCount < 3;
            },
            retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
            refetchOnWindowFocus: false, // Avoid excessive refetches when switching tabs
            refetchOnReconnect: true, // Fetch when network reconnects
          },
          mutations: {
            retry: 1, // Only retry mutations once safely
          },
        },
      }),
    [],
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
