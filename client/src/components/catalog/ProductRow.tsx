import { useSelection } from "../../contexts/SelectionContext";
import { productImageUrl } from "../../lib/image";

import StockInput from "./StockInput";

import type { Product } from "../../types";

type ProductRowProps = {
  product: Product;
  onImageClick: (src: string) => void;
};

// Une ligne du tableau des produits (19 colonnes, dont 4 masquées),
// équivalent de `generateTableRowsConsu0.mjs` côté client.
function ProductRow({ product, onImageClick }: ProductRowProps) {
  const { isSelected, toggleCode } = useSelection();
  const imageUrl = productImageUrl(product.url);

  return (
    <tr style={{ textAlign: "right", verticalAlign: "middle" }}>
      <td>
        <input
          type="checkbox"
          checked={isSelected(product.code)}
          onChange={(event) => toggleCode(product.code, event.target.checked)}
        />
      </td>
      <td data-col="Image">
        {imageUrl ? (
          <button
            type="button"
            className="product-image-button"
            onClick={() => onImageClick(imageUrl)}
          >
            <img
              src={imageUrl}
              alt={product.designation}
              className="product-image"
            />
          </button>
        ) : null}
      </td>
      <td data-col="Code">{product.code}</td>
      <td
        data-col="Designation"
        style={{ textAlign: "left", verticalAlign: "middle" }}
      >
        {product.designation}
        {product.qteAppro ? (
          <span style={{ color: "red" }}> (Dde S0: {product.qteAppro}) </span>
        ) : null}
      </td>
      <td data-col="Rayon" hidden>
        {product.rayon}
      </td>
      <td data-col="Famille" hidden>
        {product.famille}
      </td>
      <td data-col="SousFamille" hidden>
        {product.sousFamille}
      </td>
      <td data-col="Format" hidden>
        {product.format}
      </td>
      <td data-col="casier">{product.casier}</td>
      <td data-col="Stk0">{product.Stk0}</td>
      <td data-col="Stk1">{product.Stk1}</td>
      <td data-col="DdeStk0">
        <StockInput field="DdeStk0" code={product.code} stk0={product.Stk0} />
      </td>
      <td data-col="NStk0">
        <StockInput field="NStk0" code={product.code} stk0={product.Stk0} />
      </td>
      <td data-col="ApproStk0">
        <StockInput field="ApproStk0" code={product.code} stk0={product.Stk0} />
      </td>
      <td data-col="RestDdeStk0">
        <StockInput
          field="RestDdeStk0"
          code={product.code}
          stk0={product.Stk0}
        />
      </td>
      <td data-col="NStk1">
        <StockInput field="NStk1" code={product.code} stk1={product.Stk1} />
      </td>
      <td data-col="NCasier">
        <StockInput field="NCasier" code={product.code} />
      </td>
      <td data-col="DdeStk1">
        <StockInput field="DdeStk1" code={product.code} stk0={product.Stk0} />
      </td>
      <td data-col="QteFact">{product.qteFact}</td>
    </tr>
  );
}

export default ProductRow;
