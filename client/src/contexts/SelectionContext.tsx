import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import type { ReactNode } from "react";

import {
  clearSelection as clearStoredSelection,
  readSelection,
  writeSelection,
} from "../lib/storage";

// Articles cochés dans le tableau ou le carousel.
// Remplace `handleCheckboxChange` / `loadSelection` / `clearSelection` du v4.2
// avec la même clé de persistance (`checkedItems`).

type SelectionContextValue = {
  selectedCodes: string[];
  isSelected: (code: string) => boolean;
  toggleCode: (code: string, checked: boolean) => void;
  clearAll: () => void;
};

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [selectedCodes, setSelectedCodes] = useState<string[]>(() =>
    readSelection(),
  );

  const isSelected = useCallback(
    (code: string) => selectedCodes.includes(code),
    [selectedCodes],
  );

  const toggleCode = useCallback((code: string, checked: boolean) => {
    setSelectedCodes((current) => {
      const next = checked
        ? [...current.filter((item) => item !== code), code]
        : current.filter((item) => item !== code);

      writeSelection(next);

      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    clearStoredSelection();
    setSelectedCodes([]);
  }, []);

  const value = useMemo(
    () => ({ selectedCodes, isSelected, toggleCode, clearAll }),
    [selectedCodes, isSelected, toggleCode, clearAll],
  );

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection(): SelectionContextValue {
  const context = useContext(SelectionContext);

  if (context === null) {
    throw new Error("useSelection doit être utilisé dans un SelectionProvider");
  }

  return context;
}
