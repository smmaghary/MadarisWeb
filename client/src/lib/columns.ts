import type { ColumnField, StockAction, StockField, StockType } from "../types";

// Constantes métier reprises telles quelles du v4.2 :
// `public/js/common.js` (STOCK_STORAGE_KEYS, COLUMN_CONFIG, defaultVisibilityConfig),
// `src/views/index.html` (s0_options / s1_options) et le formulaire de recherche.

// Colonnes de saisie persistées (ordre d'affichage du tableau)
export const STOCK_FIELDS: StockField[] = [
  "DdeStk0",
  "NStk0",
  "ApproStk0",
  "RestDdeStk0",
  "NStk1",
  "NCasier",
  "DdeStk1",
];

// Colonnes masquables : les colonnes de saisie + QteFact (COLUMN_CONFIG du v4.2)
export const COLUMN_FIELDS: ColumnField[] = [...STOCK_FIELDS, "QteFact"];

// Clé de persistance des articles cochés
export const SELECTION_KEY = "checkedItems";

// Index (1-based) des colonnes concernées par le masquage, comme COLUMN_CONFIG
export const COLUMN_INDEXES: Record<ColumnField, number> = {
  DdeStk0: 12,
  NStk0: 13,
  ApproStk0: 14,
  RestDdeStk0: 15,
  NStk1: 16,
  NCasier: 17,
  DdeStk1: 18,
  QteFact: 19,
};

// Visibilité par défaut des colonnes de saisie selon l'action métier choisie
export const VISIBILITY_CONFIG: Record<
  StockAction,
  Record<StockField, boolean>
> = {
  "Consultation produits": {
    DdeStk0: false,
    NStk0: false,
    ApproStk0: false,
    RestDdeStk0: false,
    NStk1: false,
    NCasier: false,
    DdeStk1: false,
  },
  "Demande appro S0": {
    DdeStk0: true,
    NStk0: false,
    ApproStk0: false,
    RestDdeStk0: false,
    NStk1: false,
    NCasier: false,
    DdeStk1: false,
  },
  "Correction S0": {
    DdeStk0: false,
    NStk0: true,
    ApproStk0: false,
    RestDdeStk0: false,
    NStk1: false,
    NCasier: false,
    DdeStk1: false,
  },
  "Appro S0": {
    DdeStk0: false,
    NStk0: false,
    ApproStk0: true,
    RestDdeStk0: true,
    NStk1: false,
    NCasier: false,
    DdeStk1: false,
  },
  "Correction stock S1": {
    DdeStk0: false,
    NStk0: false,
    ApproStk0: false,
    RestDdeStk0: false,
    NStk1: true,
    NCasier: false,
    DdeStk1: false,
  },
  "Correction casier S1": {
    DdeStk0: false,
    NStk0: false,
    ApproStk0: false,
    RestDdeStk0: false,
    NStk1: false,
    NCasier: true,
    DdeStk1: false,
  },
  "Demande Appro S1": {
    DdeStk0: false,
    NStk0: false,
    ApproStk0: false,
    RestDdeStk0: false,
    NStk1: false,
    NCasier: false,
    DdeStk1: true,
  },
};

// Actions proposées selon le type de stock (S0 / S1)
export const STOCK_TYPE_ACTIONS: Record<StockType, StockAction[]> = {
  s0: ["Consultation produits", "Demande appro S0", "Correction S0"],
  s1: [
    "Consultation produits",
    "Appro S0",
    "Correction stock S1",
    "Correction casier S1",
    "Demande Appro S1",
  ],
};

// Critères du formulaire de recherche du tableau produits
export const SEARCH_TYPES = [
  "NoPiece",
  "NoListe",
  "Rayon",
  "Casier",
  "Code",
  "Designation",
  "Appro-0",
  "Appro-1",
];

// Critères de recherche filtres sans valeur saisie
export const APPRO_FILTER_TYPES = ["Appro-0", "Appro-1"];

// Critères de la page Appro (repris de la vue historique `appro.html`)
export const APPRO_SEARCH_TYPES = [
  "NoPiece",
  "NoListe",
  "Rayon",
  "Casier",
  "Code",
  "Designation",
  "ApproStk0",
  "ApproStk1",
];

export const APPRO_FILTER_SEARCH_TYPES = ["ApproStk0", "ApproStk1"];

// Options du sélecteur de tri
export const SORT_OPTIONS = [
  "Code",
  "Designation",
  "Casier",
  "Stk0",
  "Stk1",
  "Rayon-Fam-Sous-Format",
];

// En-têtes du tableau des produits (ordre identique à `consu0.html`)
export type TableColumn = {
  key: string;
  label: string;
  hidden?: boolean;
};

export const PRODUCT_TABLE_COLUMNS: TableColumn[] = [
  { key: "Select", label: "Select" },
  { key: "Image", label: "Image" },
  { key: "Code", label: "Code" },
  { key: "Designation", label: "Designation" },
  { key: "Rayon", label: "Rayon", hidden: true },
  { key: "Famille", label: "Famille", hidden: true },
  { key: "SousFamille", label: "SousFamille", hidden: true },
  { key: "Format", label: "Format", hidden: true },
  { key: "casier", label: "Casier" },
  { key: "Stk0", label: "Stk0" },
  { key: "Stk1", label: "Stk1" },
  { key: "DdeStk0", label: "DdeStk0" },
  { key: "NStk0", label: "NStk0" },
  { key: "ApproStk0", label: "ApproStk0" },
  { key: "RestDdeStk0", label: "RestDdeStk0" },
  { key: "NStk1", label: "NStk1" },
  { key: "NCasier", label: "NCasier" },
  { key: "DdeStk1", label: "DdeStk1" },
  { key: "QteFact", label: "QteFact" },
];

// Colonnes triables par clic sur l'en-tête (setupTableSorting du v4.2)
export const SORTABLE_COLUMNS: Record<string, "string" | "number"> = {
  Code: "string",
  Designation: "string",
  casier: "string",
  Stk0: "number",
  Stk1: "number",
};
