// Types métier du client (miroir de `server/src/types/index.ts`)

// Un produit du catalogue (`/consu0` de l'API 4D)
export type Product = {
  code: string;
  designation: string;
  casier: string;
  Stk0: string;
  Stk1: string;
  url: string;
  qteAppro: string;
  rupt: string;
  retvte: string;
  qteFact: string;
  rayon: string;
  famille: string;
  sousFamille: string;
  format: string;
};

// Un article de la vue Appro (`/Appro` de l'API 4D)
export type ApproArticle = {
  code: string;
  designation: string;
  Casier: string;
  Stk0: string;
  Stk1: string;
  Appro: string;
  url: string;
};

// Réponse de `GET /consu0`
export type ProductsResponse = {
  title: string[];
  products: Product[];
};

// Réponse de `GET /Appro`
export type ApproResponse = {
  title: string[];
  articles: ApproArticle[];
};

// Colonnes de saisie persistées dans localStorage (v4.2 : STOCK_STORAGE_KEYS)
export type StockField =
  | "DdeStk0"
  | "NStk0"
  | "ApproStk0"
  | "RestDdeStk0"
  | "NStk1"
  | "NCasier"
  | "DdeStk1";

// Colonnes dont la visibilité est réglable (v4.2 : COLUMN_CONFIG, qui incluait QteFact)
export type ColumnField = StockField | "QteFact";

// Actions métier proposées sur l'écran de démarrage
export type StockAction =
  | "Consultation produits"
  | "Demande appro S0"
  | "Correction S0"
  | "Appro S0"
  | "Correction stock S1"
  | "Correction casier S1"
  | "Demande Appro S1";

// Type de stock choisi (boutons S0 / S1)
export type StockType = "s0" | "s1";

// Vue d'affichage des produits
export type ViewMode = "liste" | "carousel";

// Critère de recherche envoyé au serveur
export type SearchCriteria = {
  searchType: string;
  searchValue: string;
};

// Critères de tri du tableau
export type SortKey =
  | "Code"
  | "Designation"
  | "Casier"
  | "Stk0"
  | "Stk1"
  | "Rayon-Fam-Sous-Format";

export type SortOrder = "asc" | "desc";
