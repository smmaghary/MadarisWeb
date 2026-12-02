import { useEffect, useState } from "react";

import { useSettings } from "../../contexts/SettingsContext";
import { useSynthesis } from "../../contexts/SynthesisContext";

import "./StockInput.css";

import type { StockField } from "../../types";

type StockInputProps = {
  field: StockField;
  code: string;
  stk0?: string;
  stk1?: string;
  // Le tableau enregistre à la frappe, le carousel à la sortie du champ (v4.2)
  commitOn?: "change" | "blur";
  variant?: "table" | "carousel";
};

// Champ de saisie d'une colonne de stock pour un article.
// Remplace les `<input oninput="saveValue(this)">` générés en HTML par le v4.2.
function StockInput({
  field,
  code,
  stk0,
  stk1,
  commitOn = "change",
  variant = "table",
}: StockInputProps) {
  const { getValue, saveValue } = useSynthesis();
  const { columnVisibility } = useSettings();

  const storedValue = getValue(field, code);
  const [draft, setDraft] = useState(storedValue);

  // Reprend la valeur du stockage (chargement de la page, après enregistrement...)
  useEffect(() => {
    setDraft(storedValue);
  }, [storedValue]);

  const commit = (value: string) =>
    saveValue({ field, code, value, stk0, stk1 });

  const isText = field === "NCasier";
  const noRightAlignment = field === "DdeStk0" || field === "NStk0";

  const className =
    variant === "carousel"
      ? `carousel-stock-input${columnVisibility[field] ? "" : " stock-input-hidden"}`
      : `stock-input${noRightAlignment ? "" : " stock-input-right"}`;

  return (
    <input
      type={isText ? "text" : "number"}
      min={isText ? undefined : 0}
      step={isText ? undefined : "any"}
      className={className}
      placeholder={variant === "carousel" ? field : undefined}
      value={draft}
      onChange={(event) => {
        setDraft(event.target.value);

        if (commitOn === "change") {
          commit(event.target.value);
        }
      }}
      onBlur={(event) => {
        if (commitOn === "blur") {
          commit(event.target.value);
        }
      }}
    />
  );
}

export default StockInput;
