import { useCallback, useState } from "react";

import { sortProducts } from "../lib/sort";

import type { Product, SortKey, SortOrder } from "../types";

type SortState = {
  key: SortKey;
  order: SortOrder;
};

// Tri des produits des écrans Liste et Carousel.
// Reprend les deux entrées du v4.2 : le sélecteur « Trier... » (tri croissant
// immédiat) et le clic sur un en-tête de colonne (inversion croissant/décroissant).
export const useProductSorting = (products: Product[]) => {
  const [sort, setSort] = useState<SortState | null>(null);

  const handleSortChange = useCallback((value: string) => {
    if (!value) {
      return;
    }

    setSort({ key: value as SortKey, order: "asc" });
  }, []);

  // Mise à jour fonctionnelle : deux clics rapides inversent bien l'ordre
  const handleSortToggle = useCallback((key: SortKey) => {
    setSort((current) =>
      current !== null && current.key === key
        ? { key, order: current.order === "asc" ? "desc" : "asc" }
        : { key, order: "asc" },
    );
  }, []);

  return {
    sortedProducts: sortProducts(
      products,
      sort?.key ?? null,
      sort?.order ?? "asc",
    ),
    sortKey: sort?.key ?? null,
    sortOrder: sort?.order ?? "asc",
    handleSortChange,
    handleSortToggle,
  };
};
