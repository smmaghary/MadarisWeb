import type { Product, SortKey, SortOrder } from "../types";

// Tris du v4.2 (sortTable, sortTableByColumn, genericSort) réécrits en fonctions pures.
// Comparateurs identiques : `localeCompare` numérique et insensible à la casse pour
// le texte, `parseFloat` (0 par défaut) pour les stocks.

const compareText = (a: string, b: string): number =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

const compareNumbers = (a: string, b: string): number =>
  (Number.parseFloat(a) || 0) - (Number.parseFloat(b) || 0);

const direction = (order: SortOrder): number => (order === "asc" ? 1 : -1);

// Colonne de tri -> champ du produit (les noms de champs du 4D sont hétérogènes :
// `code`, `designation`, `casier` en minuscules mais `Stk0` / `Stk1`).
const readSortValue = (product: Product, key: SortKey): string => {
  switch (key) {
    case "Code": {
      return product.code;
    }
    case "Designation": {
      return product.designation;
    }
    case "Casier": {
      return product.casier;
    }
    case "Stk0": {
      return product.Stk0;
    }
    case "Stk1": {
      return product.Stk1;
    }
    default: {
      return "";
    }
  }
};

const compareProducts = (
  productA: Product,
  productB: Product,
  key: SortKey,
): number => {
  if (key === "Rayon-Fam-Sous-Format") {
    return (
      compareText(productA.rayon, productB.rayon) ||
      compareText(productA.famille, productB.famille) ||
      compareText(productA.sousFamille, productB.sousFamille) ||
      compareText(productA.format, productB.format)
    );
  }

  const valueA = readSortValue(productA, key);
  const valueB = readSortValue(productB, key);

  if (key === "Stk0" || key === "Stk1") {
    return compareNumbers(valueA, valueB);
  }

  return compareText(valueA, valueB);
};

export const sortProducts = (
  products: Product[],
  key: SortKey | null,
  order: SortOrder,
): Product[] => {
  if (!key) {
    return products;
  }

  const multiplier = direction(order);

  return [...products].sort(
    (productA, productB) =>
      compareProducts(productA, productB, key) * multiplier,
  );
};
