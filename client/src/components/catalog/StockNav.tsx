import { useState } from "react";

import { useNavigate } from "react-router";

import { useSelection } from "../../contexts/SelectionContext";
import { useSettings } from "../../contexts/SettingsContext";
import { useSynthesis } from "../../contexts/SynthesisContext";
import {
  COLUMN_FIELDS,
  SEARCH_TYPES,
  SELECTION_KEY,
  SORT_OPTIONS,
} from "../../lib/columns";
import {
  SYNTHESIS_KEYS,
  isSearchValueDisabled,
  isSynthesisType,
  resolveSearchValue,
} from "../../lib/search";

import "./StockNav.css";

import type { ColumnField, SearchCriteria, ViewMode } from "../../types";

type StockNavProps = {
  view: ViewMode;
  page: number;
  onSearch: (criteria: SearchCriteria) => void;
  onPageChange: (page: number) => void;
  onSortChange: (sortKey: string) => void;
  onOpenSaveReport: () => void;
  onClearSelection: () => void;
};

// Barre d'outils commune aux écrans Liste et Carousel.
// Remplace `injectStockNavAndSearch()` + `setupCommonEventListeners()` du v4.2 :
// mêmes libellés, mêmes critères de recherche, même gestion de la pagination.
function StockNav({
  view,
  page,
  onSearch,
  onPageChange,
  onSortChange,
  onOpenSaveReport,
  onClearSelection,
}: StockNavProps) {
  const navigate = useNavigate();
  const { columnVisibility, toggleColumn, setAllColumns } = useSettings();
  const { hasValue, serializedValue } = useSynthesis();
  const { selectedCodes } = useSelection();

  const [searchType, setSearchType] = useState(SEARCH_TYPES[0]);
  const [searchValue, setSearchValue] = useState("");

  const searchValueDisabled = isSearchValueDisabled(searchType);

  // Critères de synthèse disponibles (données présentes dans localStorage)
  const availableSynthesisKeys = SYNTHESIS_KEYS.filter((key) => hasValue(key));

  const handleSearchTypeChange = (value: string) => {
    setSearchType(value);

    // Un critère de synthèse lance immédiatement la recherche (v4.2)
    if (isSynthesisType(value)) {
      const synthesisValue = serializedValue(value);

      if (synthesisValue.trim() !== "") {
        onSearch({ searchType: value, searchValue: synthesisValue });
      } else {
        alert(`Aucune donnée à synthétiser pour "${value}".`);
        setSearchType("");
      }
    }
  };

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();

    const value = resolveSearchValue(searchType, searchValue);

    if (!value) {
      return;
    }

    onSearch({ searchType, searchValue: value });
  };

  const handleColumnChange = (value: string) => {
    if (value === "toggle-all") {
      setAllColumns(true);
    } else if (value === "toggle-none") {
      setAllColumns(false);
    } else if (value.startsWith("toggle-")) {
      toggleColumn(value.replace("toggle-", "") as ColumnField);
    }
  };

  return (
    <div className="search-container">
      <div className="nav">
        <div className="menu-group">
          <button type="button" onClick={() => navigate("/")}>
            Setup
          </button>
          <button type="button" onClick={onOpenSaveReport}>
            Enregistrer
          </button>
        </div>

        <select
          value=""
          aria-label="Colonnes visibles"
          onChange={(event) => handleColumnChange(event.target.value)}
        >
          <option value="">Col.visibles...</option>
          <option value="toggle-all">Tout afficher</option>
          <option value="toggle-none">Tout masquer</option>
          {COLUMN_FIELDS.map((field) => (
            <option key={field} value={`toggle-${field}`}>
              {columnVisibility[field] ? "✓ " : ""}
              {field}
            </option>
          ))}
        </select>

        <div className="action-group">
          <button type="button" onClick={onClearSelection}>
            {view === "carousel" ? "Eff.sélection" : "Décocher"}
          </button>
          <select
            value=""
            aria-label="Trier"
            style={{ marginRight: 5 }}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="">Trier...</option>
            {SORT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <button type="button" onClick={() => navigate("/photos")}>
            Photos
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <select
          value={searchType}
          aria-label="Critère de recherche"
          style={{ marginRight: 5 }}
          onChange={(event) => handleSearchTypeChange(event.target.value)}
        >
          {SEARCH_TYPES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
          {availableSynthesisKeys.map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
          {selectedCodes.length > 0 ? (
            <option value={SELECTION_KEY}>Sélection</option>
          ) : null}
        </select>

        <input
          type="text"
          value={searchValue}
          style={{ width: 30 }}
          disabled={searchValueDisabled}
          required={!searchValueDisabled}
          onChange={(event) => setSearchValue(event.target.value)}
        />

        <button type="submit" style={{ marginLeft: 5 }}>
          Chercher
        </button>

        <button
          type="button"
          style={{ marginLeft: 10 }}
          onClick={() => {
            if (page > 1) {
              onPageChange(page - 1);
            }
          }}
        >
          -
        </button>
        <span className="search-page-label">{page}</span>
        <button type="button" onClick={() => onPageChange(page + 1)}>
          +
        </button>
      </form>
    </div>
  );
}

export default StockNav;
