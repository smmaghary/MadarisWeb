import { useRef } from "react";

import ProductCard from "./ProductCard";

import "./ProductCarousel.css";

import type { Product } from "../../types";

type ProductCarouselProps = {
  products: Product[];
  onImageClick: (src: string) => void;
};

// Carrousel horizontal des produits avec navigation par flèches,
// équivalent de `populateCarousel()` + `setupCarouselNavigationAfterRender()` (v4.2).
function ProductCarousel({ products, onImageClick }: ProductCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollBy = (left: number) => {
    carouselRef.current?.scrollBy({ left, behavior: "smooth" });
  };

  return (
    <div className="carousel-container">
      <div className="carousel" ref={carouselRef}>
        {products.length === 0 ? (
          <div className="carousel-empty">Aucun produit à afficher.</div>
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.code}
              product={product}
              onImageClick={onImageClick}
            />
          ))
        )}
      </div>
      <button
        type="button"
        className="carousel-prev"
        onClick={() => scrollBy(-350)}
      >
        ←
      </button>
      <button
        type="button"
        className="carousel-next"
        onClick={() => scrollBy(350)}
      >
        →
      </button>
    </div>
  );
}

export default ProductCarousel;
