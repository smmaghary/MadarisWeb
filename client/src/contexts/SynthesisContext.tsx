import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";

import { STOCK_FIELDS } from "../lib/columns";
import {
  readSerializedStockValues,
  readStockValues,
  saveStockValue,
} from "../lib/storage";

import type { SaveStockValueInput, StoredValues } from "../lib/storage";
import type { StockField } from "../types";

// Valeurs saisies par article et par colonne (DdeStk0, NStk0, ...).
// Remplace `loadStoredValues()` / `saveValue()` / `getStoredValues()` du v4.2 :
// mêmes clés localStorage, mêmes formats de sérialisation.

type SynthesisContextValue = {
  getValue: (field: StockField, code: string) => string;
  saveValue: (input: SaveStockValueInput) => void;
  serializedValue: (field: string) => string;
  hasValue: (field: string) => boolean;
  reload: () => void;
};

const SynthesisContext = createContext<SynthesisContextValue | null>(null);

const readAllStockValues = (): Record<string, StoredValues> => {
  const allValues: Record<string, StoredValues> = {};

  for (const field of STOCK_FIELDS) {
    allValues[field] = readStockValues(field);
  }

  return allValues;
};

export function SynthesisProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<Record<string, StoredValues>>(() =>
    readAllStockValues(),
  );

  const saveValue = useCallback((input: SaveStockValueInput) => {
    saveStockValue(input);

    setValues((current) => ({
      ...current,
      [input.field]: readStockValues(input.field),
    }));
  }, []);

  const reload = useCallback(() => {
    setValues(readAllStockValues());
  }, []);

  const getValue = useCallback(
    (field: StockField, code: string) => values[field]?.[code]?.value ?? "",
    [values],
  );

  // Lecture directe du stockage : toujours à jour, sans dépendre de l'état React
  const serializedValue = useCallback(
    (field: string) => readSerializedStockValues(field),
    [],
  );

  // `values` sert de dépendance de rendu : les options de synthèse doivent
  // apparaître/disparaître dès qu'une saisie est ajoutée ou supprimée.
  const hasValue = useCallback(
    (field: string) => {
      const storedValues = values[field];

      return storedValues !== undefined && Object.keys(storedValues).length > 0;
    },
    [values],
  );

  const value = useMemo(
    () => ({ getValue, saveValue, serializedValue, hasValue, reload }),
    [getValue, saveValue, serializedValue, hasValue, reload],
  );

  return (
    <SynthesisContext.Provider value={value}>
      {children}
    </SynthesisContext.Provider>
  );
}

export function useSynthesis(): SynthesisContextValue {
  const context = useContext(SynthesisContext);

  if (context === null) {
    throw new Error("useSynthesis doit être utilisé dans un SynthesisProvider");
  }

  return context;
}
