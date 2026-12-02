import { useState } from "react";

import { useSearchParams } from "react-router";

import CascadingFilters from "../../components/catalog/CascadingFilters";
import ProductTable from "../../components/catalog/ProductTable";
import StockNav from "../../components/catalog/StockNav";
import ImageModal from "../../components/common/ImageModal";
import SaveReportModal from "../../components/common/SaveReportModal";
import { useSelection } from "../../contexts/SelectionContext";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useProductSorting } from "../../hooks/useProductSorting";
import { useProducts } from "../../hooks/useProducts";
import { useSaveReport } from "../../hooks/useSaveReport";
import { readSearchCriteria } from "../../lib/search";

import "./ProductsListPage.css";

import type { SearchCriteria } from "../../types";

// Écran « Liste » : tableau de saisie des mouvements de stock.
// Remplace `src/views/consu0.html` + `public/js/consu0.js` + `common.js` du v4.2.
function ProductsListPage() {
  usePageTitle("Gestion de stocks");

  const [searchParams, setSearchParams] = useSearchParams();
  const { searchType, searchValue } = readSearchCriteria(searchParams);
  const page = Number.parseInt(searchParams.get("page") ?? "1", 10) || 1;

  const productsQuery = useProducts({ searchType, searchValue, page });
  const { clearAll } = useSelection();
  const { hasData, saveReport } = useSaveReport();

  const [imageSrc, setImageSrc] = useState("");
  const [isSaveReportOpen, setIsSaveReportOpen] = useState(false);

  const products = productsQuery.data?.products ?? [];
  const title = productsQuery.data?.title ?? [];

  const {
    sortedProducts,
    sortKey,
    sortOrder,
    handleSortChange,
    handleSortToggle,
  } = useProductSorting(products);

  // Navigation : les critères sont conservés dans l'URL
  const goTo = (criteria: SearchCriteria, nextPage: number) => {
    const nextParams = new URLSearchParams();

    if (criteria.searchType && criteria.searchValue) {
      nextParams.set("searchType", criteria.searchType);
      nextParams.set("searchValue", criteria.searchValue);
    }

    nextParams.set("page", String(nextPage));
    setSearchParams(nextParams);
  };

  const handleOpenSaveReport = () => {
    if (!hasData()) {
      alert("Il n'y a aucune donnée à enregistrer.");
      return;
    }

    setIsSaveReportOpen(true);
  };

  return (
    <div>
      <StockNav
        view="liste"
        page={page}
        onSearch={(criteria) => goTo(criteria, 1)}
        onPageChange={(nextPage) => goTo({ searchType, searchValue }, nextPage)}
        onSortChange={handleSortChange}
        onOpenSaveReport={handleOpenSaveReport}
        onClearSelection={clearAll}
      />

      <CascadingFilters
        searchType={searchType}
        searchValue={searchValue}
        onFilterChange={(nextSearchType, nextSearchValue) =>
          goTo({ searchType: nextSearchType, searchValue: nextSearchValue }, 1)
        }
      />

      <h3 className="stock-heading">GESTION STOCKS MADARIS</h3>
      <h4 className="stock-title">
        {title.map((line, index) => (
          <span key={line}>
            {index > 0 ? <br /> : null}
            {line}
          </span>
        ))}
      </h4>

      {productsQuery.isError ? (
        <p className="status-error">
          Impossible de charger les produits depuis le serveur 4D.
        </p>
      ) : null}

      <ProductTable
        products={sortedProducts}
        sortKey={sortKey}
        sortOrder={sortOrder}
        onSortToggle={handleSortToggle}
        onImageClick={setImageSrc}
      />

      <ImageModal src={imageSrc} onClose={() => setImageSrc("")} />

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

export default ProductsListPage;
