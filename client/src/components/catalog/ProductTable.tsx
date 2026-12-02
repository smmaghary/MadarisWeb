import { useSettings } from "../../contexts/SettingsContext";
import { PRODUCT_TABLE_COLUMNS } from "../../lib/columns";

import ProductRow from "./ProductRow";

import "./ProductTable.css";

import type { Product, SortKey, SortOrder } from "../../types";

type ProductTableProps = {
  products: Product[];
  sortKey: SortKey | null;
  sortOrder: SortOrder;
  onSortToggle: (sortKey: SortKey) => void;
  onImageClick: (src: string) => void;
};

// Correspondance entre la clé de colonne affichée et la clé de tri
const COLUMN_TO_SORT_KEY: Record<string, SortKey> = {
  Code: "Code",
  Designation: "Designation",
  casier: "Casier",
  Stk0: "Stk0",
  Stk1: "Stk1",
};

// Tableau des produits (19 colonnes dont 4 masquées), triable par en-tête.
function ProductTable({
  products,
  sortKey,
  sortOrder,
  onSortToggle,
  onImageClick,
}: ProductTableProps) {
  const { columnVisibility } = useSettings();

  // Classes de masquage des colonnes de saisie (hide-col-<champ>)
  const hiddenColumnClasses = Object.entries(columnVisibility)
    .filter(([, visible]) => !visible)
    .map(([field]) => `hide-col-${field}`)
    .join(" ");

  const tableClassName = [
    "product-table",
    hiddenColumnClasses,
    columnVisibility.NStk0 ? "style-col-NStk0" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <table className={tableClassName}>
      <thead>
        <tr>
          {PRODUCT_TABLE_COLUMNS.map((column) => {
            const columnSortKey = COLUMN_TO_SORT_KEY[column.key];
            const isSortable = columnSortKey !== undefined;

            const sortClassName = isSortable
              ? `sortable${sortKey === columnSortKey ? ` ${sortOrder}` : ""}`
              : undefined;

            return (
              <th
                key={column.key}
                hidden={column.hidden}
                className={sortClassName}
                onClick={
                  isSortable ? () => onSortToggle(columnSortKey) : undefined
                }
                onKeyDown={
                  isSortable
                    ? (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          onSortToggle(columnSortKey);
                        }
                      }
                    : undefined
                }
                tabIndex={isSortable ? 0 : undefined}
              >
                {column.label}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <ProductRow
            key={product.code}
            product={product}
            onImageClick={onImageClick}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;
