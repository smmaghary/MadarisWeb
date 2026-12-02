import {
  COLUMN_FIELDS,
  SELECTION_KEY,
  STOCK_FIELDS,
  VISIBILITY_CONFIG,
} from "./columns";

import type { ColumnField, StockAction, StockField } from "../types";

// Persistance `localStorage` : port fidèle de `public/js/common.js` du v4.2.
// Les clés ET les formats sérialisés sont identiques, les saisies déjà
// enregistrées par les utilisateurs sont donc reprises telles quelles.
//
//   DdeStk0 / ApproStk0 / RestDdeStk0 / DdeStk1 : code;valeur/code;valeur
//   NStk0                                      : code;Stk0;NStk0/...
//   NStk1                                      : code;Stk1;NStk1/...
//   NCasier                                    : code;NCasier/...
//   checkedItems                               : code/code/...

export type StoredEntry = {
  value: string;
  reference?: string;
};

export type StoredValues = Record<string, StoredEntry>;

type SaveStockValueInput = {
  field: StockField;
  code: string;
  value: string;
  stk0?: string;
  stk1?: string;
};

export type { SaveStockValueInput };

const isReferenceField = (field: string): boolean =>
  field === "NStk0" || field === "NStk1";

export const readStockValues = (field: string): StoredValues => {
  const storedData = localStorage.getItem(field);
  const values: StoredValues = {};

  if (!storedData) {
    return values;
  }

  for (const entry of storedData.split("/")) {
    if (!entry) {
      continue;
    }

    const parts = entry.split(";");

    if (isReferenceField(field) && parts.length >= 3) {
      values[parts[0]] = { reference: parts[1], value: parts[2] };
    } else if (parts.length >= 2) {
      values[parts[0]] = { value: parts[1] };
    }
  }

  return values;
};

export const serializeStockValues = (
  field: string,
  values: StoredValues,
): string =>
  Object.entries(values)
    .map(([code, entry]) =>
      isReferenceField(field)
        ? `${code};${entry.reference ?? ""};${entry.value}`
        : `${code};${entry.value}`,
    )
    .join("/");

const writeStockValues = (field: string, values: StoredValues): void => {
  const serialized = serializeStockValues(field, values);

  if (serialized) {
    localStorage.setItem(field, serialized);
  } else {
    localStorage.removeItem(field);
  }
};

// Équivalent de `saveValue()` : une saisie vide supprime l'entrée, une valeur
// numérique négative ou non numérique est ignorée.
export const saveStockValue = ({
  field,
  code,
  value,
  stk0,
  stk1,
}: SaveStockValueInput): void => {
  if (isReferenceField(field) && Number.isNaN(Number(value))) {
    return;
  }

  const values = readStockValues(field);

  const shouldStore =
    field === "NCasier"
      ? value.trim() !== ""
      : value !== "" && Number.parseFloat(value) >= 0;

  if (shouldStore) {
    const reference =
      field === "NStk0" ? stk0 : field === "NStk1" ? stk1 : undefined;

    values[code] = reference ? { value, reference } : { value };
  } else {
    delete values[code];
  }

  writeStockValues(field, values);
};

// Valeur mémorisée d'une colonne pour un article
export const readStockValue = (field: StockField, code: string): string =>
  readStockValues(field)[code]?.value ?? "";

// Valeurs sérialisées d'une colonne (utilisées comme critère de synthèse)
export const readSerializedStockValues = (field: string): string =>
  localStorage.getItem(field) ?? "";

// Clés de saisie effectivement renseignées (pour l'enregistrement du rapport)
export const readFilledStockFields = (): { key: string; value: string }[] => {
  const filledFields: { key: string; value: string }[] = [];

  for (const key of STOCK_FIELDS) {
    const value = localStorage.getItem(key);

    if (value !== null && value.trim() !== "") {
      filledFields.push({ key, value });
    }
  }

  return filledFields;
};

export const clearStockValues = (fields: string[]): void => {
  for (const field of fields) {
    localStorage.removeItem(field);
  }
};

// --- Sélection d'articles ---------------------------------------------------

export const readSelection = (): string[] => {
  const storedData = localStorage.getItem(SELECTION_KEY);

  return storedData ? storedData.split("/").filter(Boolean) : [];
};

export const writeSelection = (codes: string[]): void => {
  localStorage.setItem(SELECTION_KEY, codes.join("/"));
};

export const clearSelection = (): void => {
  localStorage.removeItem(SELECTION_KEY);
};

// --- Visibilité des colonnes ----------------------------------------------

export const readColumnVisibility = (field: ColumnField): boolean => {
  const stored = localStorage.getItem(`column-${field}`);

  return stored === null ? true : stored === "true";
};

export const writeColumnVisibility = (
  field: ColumnField,
  visible: boolean,
): void => {
  localStorage.setItem(`column-${field}`, visible.toString());
};

export const readColumnVisibilityMap = (): Record<ColumnField, boolean> => {
  const visibility = {} as Record<ColumnField, boolean>;

  for (const field of COLUMN_FIELDS) {
    visibility[field] = readColumnVisibility(field);
  }

  return visibility;
};

// --- Action métier choisie sur l'écran de démarrage ------------------------

export const readSelectedAction = (): string =>
  localStorage.getItem("selectedAction") ?? "";

export const isStockAction = (value: string): value is StockAction =>
  value in VISIBILITY_CONFIG;

// Applique une action : mémorise le choix puis ajuste la visibilité des colonnes
export const applyStockAction = (action: string): void => {
  localStorage.setItem("selectedAction", action);

  if (!isStockAction(action)) {
    return;
  }

  localStorage.setItem("visibilityConfig", JSON.stringify(VISIBILITY_CONFIG));

  for (const [field, visible] of Object.entries(VISIBILITY_CONFIG[action])) {
    localStorage.setItem(`column-${field}`, visible.toString());
  }
};
