import {
  APPRO_FILTER_SEARCH_TYPES,
  APPRO_FILTER_TYPES,
  SELECTION_KEY,
  STOCK_FIELDS,
} from "./columns";

import type { SearchCriteria, StockField } from "../types";

// Règles de recherche reprises de `public/js/common.js` (buildSearchUrl,
// toggleSearchInputState) et de `src/routes/consu0Route.mjs` (v4.2).

// Clés de synthèse : les colonnes de saisie + la sélection d'articles
export const SYNTHESIS_KEYS = [...STOCK_FIELDS, SELECTION_KEY];

export const isApproFilter = (searchType: string): boolean =>
  APPRO_FILTER_TYPES.includes(searchType);

export const isSynthesisType = (searchType: string): boolean =>
  SYNTHESIS_KEYS.includes(searchType);

export const isStockField = (value: string): value is StockField =>
  STOCK_FIELDS.includes(value as StockField);

// Valeur réellement transmise au serveur selon le critère choisi
export const resolveSearchValue = (
  searchType: string,
  rawSearchValue: string,
): string => {
  // « Appro-0 » / « Appro-1 » : pas de valeur saisie, le critère suffit
  if (isApproFilter(searchType)) {
    return searchType;
  }

  // Synthèse : la valeur est celle mémorisée dans localStorage
  if (isSynthesisType(searchType)) {
    return localStorage.getItem(searchType) ?? "";
  }

  return rawSearchValue.trim();
};

// Construit le critère à partir des paramètres d'URL de la page
export const readSearchCriteria = (
  searchParams: URLSearchParams,
): SearchCriteria => ({
  searchType: searchParams.get("searchType") ?? "",
  searchValue: searchParams.get("searchValue") ?? "",
});

// Le champ de saisie est-il désactivé pour ce critère ?
export const isSearchValueDisabled = (searchType: string): boolean =>
  isApproFilter(searchType) || isSynthesisType(searchType);

// Valeur transmise pour la page Appro (mêmes règles que la vue historique :
// les critères « ApproStk0 » / « ApproStk1 » se passent sans valeur).
export const resolveApproSearchValue = (
  searchType: string,
  rawSearchValue: string,
): string =>
  APPRO_FILTER_SEARCH_TYPES.includes(searchType)
    ? searchType
    : rawSearchValue.trim();
