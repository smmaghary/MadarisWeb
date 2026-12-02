import { useSelection } from "../../contexts/SelectionContext";
import { STOCK_FIELDS } from "../../lib/columns";
import { productImageUrl } from "../../lib/image";

import StockInput from "./StockInput";

import type { Product } from "../../types";

type ProductCardProps = {
  product: Product;
  onImageClick: (src: string) => void;
};

// Une carte produit de la vue carousel,
// équivalent de `populateCarousel()` dans public/js/carousel.js (v4.2).
function ProductCard({ product, onImageClick }: ProductCardProps) {
  const { isSelected, toggleCode } = useSelection();
  const imageUrl = productImageUrl(product.url);

  return (
    <div
      className="carousel-item"
      data-rayon={product.rayon}
      data-famille={product.famille}
      data-sous-famille={product.sousFamille}
      data-format={product.format}
    >
      {imageUrl ? (
        <button
          type="button"
          className="product-image-button"
          onClick={() => onImageClick(imageUrl)}
        >
          <img src={imageUrl} alt={product.designation} />
        </button>
      ) : null}

      <div className="product-info">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <input
            type="checkbox"
            style={{ marginRight: 30 }}
            checked={isSelected(product.code)}
            onChange={(event) => toggleCode(product.code, event.target.checked)}
          />
          <h4>
            Code:{" "}
            <span style={{ fontSize: "1.4em", fontWeight: "bold" }}>
              {product.code}
            </span>
          </h4>
        </div>

        <p>
          <span style={{ fontSize: "1.4em", fontWeight: "bold" }}>
            {product.designation}
          </span>
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <p style={{ marginRight: 10, fontSize: 14 }}>
            Casier:{" "}
            <span style={{ color: "red", fontWeight: "bold" }}>
              {product.casier}
            </span>
          </p>
          <p style={{ marginRight: 10, fontSize: 14 }}>
            Stk0:{" "}
            <span style={{ color: "red", fontWeight: "bold" }}>
              {product.Stk0}
            </span>
          </p>
          <p style={{ marginRight: 10, fontSize: 14 }}>
            Stk1:{" "}
            <span style={{ color: "red", fontWeight: "bold" }}>
              {product.Stk1}
            </span>
          </p>
          <p style={{ marginRight: 10, fontSize: 14 }}>
            QteFact: {product.qteFact}
          </p>
        </div>

        <div className="product-inputs">
          {STOCK_FIELDS.map((field) => (
            <StockInput
              key={field}
              field={field}
              code={product.code}
              stk0={product.Stk0}
              stk1={product.Stk1}
              commitOn="blur"
              variant="carousel"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
