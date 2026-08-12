import type {
  DeublinProduct,
  Filters,
  MediaType,
} from "@/data/principals/deublin/types";

import { mediaList } from "@/data/principals/deublin/media";

import {
  getFilteredProducts,
} from "@/data/principals/deublin/filterHelpers";

import ProductSection from "./ProductSection";
import NoProductsFound from "./NoProductsFound";

type ProductCatalogProps = {
  products: DeublinProduct[];
  media?: MediaType;
  filters: Filters;
};

export default function ProductCatalog({
  products,
  media,
  filters,
}: ProductCatalogProps) {
  // Selected media route
  if (media) {
    const filtered = getFilteredProducts(products, media, filters);

    if (filtered.length === 0) {
      return <NoProductsFound />;
    }

    return (
      <ProductSection
        media={media}
        products={filtered}
        filters={filters}
      />
    );
  }

  // All Products route
  const sections = mediaList
    .map(({ id }) => {
      const filteredProducts = getFilteredProducts(
        products,
        id,
        filters
      );

      if (filteredProducts.length === 0) return null;

      return (
        <ProductSection
          key={id}
          media={id}
          products={filteredProducts}
          filters={filters}
        />
      );
    })
    .filter(Boolean);

  if (sections.length === 0) {
    return <NoProductsFound />;
  }

  return <div className="space-y-12">{sections}</div>;
}