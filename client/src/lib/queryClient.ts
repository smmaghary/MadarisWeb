import { QueryClient } from "@tanstack/react-query";

// Configuration globale du cache de requêtes (méthodologie du monorepo) :
// données considérées fraîches 5 minutes, conservées 10 minutes, un seul essai.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default queryClient;
