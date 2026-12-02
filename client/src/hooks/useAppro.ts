import { useQuery } from "@tanstack/react-query";

import { approUrl, fetchJson } from "../lib/api";

import type { ApproResponse, SearchCriteria } from "../types";

// Chargement des articles de la vue Appro.
export const useAppro = ({
  searchType,
  searchValue,
  page,
}: SearchCriteria & { page: number }) =>
  useQuery({
    queryKey: ["appro", searchType, searchValue, page],
    queryFn: () =>
      fetchJson<ApproResponse>(approUrl({ searchType, searchValue, page })),
  });
