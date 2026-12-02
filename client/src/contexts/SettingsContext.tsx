import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";

import { COLUMN_FIELDS } from "../lib/columns";
import {
  applyStockAction,
  readColumnVisibilityMap,
  readSelectedAction,
  writeColumnVisibility,
} from "../lib/storage";

import type { ColumnField, StockType } from "../types";

// Réglages de session : type de stock (S0/S1), action métier choisie et
// visibilité des colonnes. Remplace `visibilityConfig`, `COLUMN_CONFIG` et les
// `column-<champ>` de `public/js/common.js` (v4.2).

type SettingsContextValue = {
  stockType: StockType;
  setStockType: (stockType: StockType) => void;
  selectedAction: string;
  applyAction: (action: string) => void;
  columnVisibility: Record<ColumnField, boolean>;
  toggleColumn: (field: ColumnField) => void;
  setAllColumns: (visible: boolean) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [stockType, setStockType] = useState<StockType>("s0");
  const [selectedAction, setSelectedAction] = useState<string>(() =>
    readSelectedAction(),
  );
  const [columnVisibility, setColumnVisibility] = useState<
    Record<ColumnField, boolean>
  >(() => readColumnVisibilityMap());

  const applyAction = useCallback((action: string) => {
    applyStockAction(action);
    setSelectedAction(action);
    setColumnVisibility(readColumnVisibilityMap());
  }, []);

  const toggleColumn = useCallback((field: ColumnField) => {
    setColumnVisibility((current) => {
      const visible = !current[field];

      writeColumnVisibility(field, visible);

      return { ...current, [field]: visible };
    });
  }, []);

  const setAllColumns = useCallback((visible: boolean) => {
    const nextVisibility = {} as Record<ColumnField, boolean>;

    for (const field of COLUMN_FIELDS) {
      writeColumnVisibility(field, visible);
      nextVisibility[field] = visible;
    }

    setColumnVisibility(nextVisibility);
  }, []);

  const value = useMemo(
    () => ({
      stockType,
      setStockType,
      selectedAction,
      applyAction,
      columnVisibility,
      toggleColumn,
      setAllColumns,
    }),
    [
      stockType,
      selectedAction,
      applyAction,
      columnVisibility,
      toggleColumn,
      setAllColumns,
    ],
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);

  if (context === null) {
    throw new Error("useSettings doit être utilisé dans un SettingsProvider");
  }

  return context;
}
