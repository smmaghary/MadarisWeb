import { useQuery } from "@tanstack/react-query";

import { fetchJson, productsUrl } from "../lib/api";

import type { ProductsResponse, SearchCriteria } from "../types";

// Chargement du catalogue de produits (tableau et carousel).
// `enabled` n'est pas nécessaire : le serveur répond aussi sans critère.
export const useProducts = ({
  searchType,
  searchValue,
  page,
}: SearchCriteria & { page: number }) =>
  useQuery({
    queryKey: ["products", searchType, searchValue, page],
    queryFn: () =>
      fetchJson<ProductsResponse>(
        productsUrl({ searchType, searchValue, page }),
      ),
  });
