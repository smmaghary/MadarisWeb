import { useEffect, useState } from "react";

import {
  useFamilles,
  useRayons,
  useSousFamilles,
} from "../../hooks/useCascadingFilters";

import "./CascadingFilters.css";

type CascadingFiltersProps = {
  searchType: string;
  searchValue: string;
  onFilterChange: (searchType: string, searchValue: string) => void;
};

type FilterSelection = {
  rayon: string;
  famille: string;
  sousFamille: string;
};

// Reconstruit la sélection des listes à partir du critère de recherche courant
// (comme `setupCascadingFilters()` qui relisait l'URL au chargement du v4.2).
const readSelection = (
  searchType: string,
  searchValue: string,
): FilterSelection => {
  const selection: FilterSelection = {
    rayon: "",
    famille: "",
    sousFamille: "",
  };

  if (!searchType || !searchValue) {
    return selection;
  }

  const parts = searchValue.split("|");

  if (searchType === "Rayon") {
    selection.rayon = parts[0] ?? "";
  } else if (searchType === "Famille") {
    selection.rayon = parts[0] ?? "";
    selection.famille = parts[1] ?? "";
  } else if (searchType === "SousFamille") {
    selection.rayon = parts[0] ?? "";
    selection.famille = parts[1] ?? "";
    selection.sousFamille = parts[2] ?? "";
  }

  return selection;
};

function CascadingFilters({
  searchType,
  searchValue,
  onFilterChange,
}: CascadingFiltersProps) {
  const [selection, setSelection] = useState<FilterSelection>(() =>
    readSelection(searchType, searchValue),
  );

  const { rayon, famille, sousFamille } = selection;

  const rayonsQuery = useRayons();
  const famillesQuery = useFamilles(rayon);
  const sousFamillesQuery = useSousFamilles(rayon, famille);

  // Resynchronise les listes quand la recherche change (ex. recherche par Rayon)
  useEffect(() => {
    setSelection(readSelection(searchType, searchValue));
  }, [searchType, searchValue]);

  const handleRayonChange = (value: string) => {
    // Le changement de rayon seul ne déclenche pas de navigation (v4.2)
    setSelection({ rayon: value, famille: "", sousFamille: "" });
  };

  const handleFamilleChange = (value: string) => {
    setSelection({ rayon, famille: value, sousFamille: "" });

    if (rayon && value) {
      onFilterChange("Famille", `${rayon}|${value}`);
    } else if (rayon) {
      onFilterChange("Rayon", rayon);
    }
  };

  const handleSousFamilleChange = (value: string) => {
    setSelection({ rayon, famille, sousFamille: value });

    if (rayon && famille && value) {
      onFilterChange("SousFamille", `${rayon}|${famille}|${value}`);
    } else if (rayon && famille) {
      onFilterChange("Famille", `${rayon}|${famille}`);
    }
  };

  return (
    <div className="filter-container">
      <label htmlFor="rayon-select">Rayon:</label>
      <select
        id="rayon-select"
        value={rayon}
        onChange={(event) => handleRayonChange(event.target.value)}
      >
        <option value="">Tous</option>
        {(rayonsQuery.data ?? []).map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <label htmlFor="famille-select">Famille:</label>
      <select
        id="famille-select"
        value={famille}
        disabled={!rayon}
        onChange={(event) => handleFamilleChange(event.target.value)}
      >
        <option value="">Toutes</option>
        {(famillesQuery.data ?? []).map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <label htmlFor="sous-famille-select">SousFamille:</label>
      <select
        id="sous-famille-select"
        value={sousFamille}
        disabled={!rayon || !famille}
        onChange={(event) => handleSousFamilleChange(event.target.value)}
      >
        <option value="">Toutes</option>
        {(sousFamillesQuery.data ?? []).map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CascadingFilters;
