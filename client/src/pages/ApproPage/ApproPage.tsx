import { useState } from "react";

import { Link, useSearchParams } from "react-router";

import ApproTable from "../../components/appro/ApproTable";
import SaveReportModal from "../../components/common/SaveReportModal";
import { useAppro } from "../../hooks/useAppro";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useSaveReport } from "../../hooks/useSaveReport";
import {
  APPRO_FILTER_SEARCH_TYPES,
  APPRO_SEARCH_TYPES,
} from "../../lib/columns";
import { resolveApproSearchValue } from "../../lib/search";

import "./ApproPage.css";

// Écran « Approvisionnement du stock 1 ».
// En v4.2 la route `/Appro` renvoyait une erreur 500 (vue `appro.html` déplacée
// dans `Archives/`) ; l'écran est ici reconstruit à partir de cette vue.
function ApproPage() {
  usePageTitle("Appro Data");

  const [searchParams, setSearchParams] = useSearchParams();
  const searchType = searchParams.get("searchType") ?? "";
  const searchValue = searchParams.get("searchValue") ?? "";
  const page = Number.parseInt(searchParams.get("page") ?? "1", 10) || 1;

  const approQuery = useAppro({ searchType, searchValue, page });
  const { hasData, saveReport } = useSaveReport();

  const [selectedType, setSelectedType] = useState(searchType || "NoPiece");
  const [inputValue, setInputValue] = useState(searchValue);
  const [isSaveReportOpen, setIsSaveReportOpen] = useState(false);

  const isFilterType = APPRO_FILTER_SEARCH_TYPES.includes(selectedType);
  const articles = approQuery.data?.articles ?? [];
  const title = approQuery.data?.title ?? [];

  const goTo = (
    nextSearchType: string,
    nextSearchValue: string,
    nextPage: number,
  ) => {
    const nextParams = new URLSearchParams();

    if (nextSearchType && nextSearchValue) {
      nextParams.set("searchType", nextSearchType);
      nextParams.set("searchValue", nextSearchValue);
    }

    nextParams.set("page", String(nextPage));
    setSearchParams(nextParams);
  };

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();

    const value = resolveApproSearchValue(selectedType, inputValue);

    if (!value) {
      return;
    }

    goTo(selectedType, value, 1);
  };

  const handleOpenSaveReport = () => {
    if (!hasData()) {
      alert("Il n'y a aucune donnée à enregistrer.");
      return;
    }

    setIsSaveReportOpen(true);
  };

  return (
    <div className="appro-page">
      <Link to="/" className="back-link">
        Menu
      </Link>

      <div className="appro-search">
        <form onSubmit={handleSubmit}>
          <select
            value={selectedType}
            aria-label="Critère de recherche"
            onChange={(event) => {
              setSelectedType(event.target.value);
              setInputValue("");
            }}
          >
            {APPRO_SEARCH_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={inputValue}
            disabled={isFilterType}
            required={!isFilterType}
            onChange={(event) => setInputValue(event.target.value)}
          />

          <button type="submit" style={{ marginLeft: 5 }}>
            Chercher
          </button>
          <button
            type="button"
            style={{ marginLeft: 10 }}
            onClick={() => {
              if (page > 1) {
                goTo(searchType, searchValue, page - 1);
              }
            }}
          >
            -
          </button>
          <span className="appro-page-label">{page}</span>
          <button
            type="button"
            onClick={() => goTo(searchType, searchValue, page + 1)}
          >
            +
          </button>
          <button
            type="button"
            style={{ marginLeft: 10 }}
            onClick={handleOpenSaveReport}
          >
            Enregistrer rapport
          </button>
        </form>
      </div>

      <p className="appro-title-main">Approvisionnement du stock 1</p>
      <p className="appro-title-data">
        {title.map((line, index) => (
          <span key={line}>
            {index > 0 ? <br /> : null}
            {line}
          </span>
        ))}
      </p>

      {approQuery.isError ? (
        <p className="status-error">
          Impossible de charger les articles depuis le serveur 4D.
        </p>
      ) : null}

      <ApproTable articles={articles} />

      {isSaveReportOpen ? (
        <SaveReportModal
          onCancel={() => setIsSaveReportOpen(false)}
          onConfirm={(name) => {
            setIsSaveReportOpen(false);
            void saveReport(name);
          }}
        />
      ) : null}
    </div>
  );
}

export default ApproPage;
