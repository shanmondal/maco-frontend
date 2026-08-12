

import type {
  DeublinProduct,
  Filters,
  MediaType,
} from "@/data/principals/deublin/types";

import { mediaList } from "@/data/principals/deublin/media";

import ProductGrid from "./ProductGrid";

type ProductSectionProps = {
  media: MediaType;
  products: DeublinProduct[];
   filters: Filters;
};

export default function ProductSection({
  media,
  products,filters
}: ProductSectionProps) {
  if (!products.length) return null;

  const mediaInfo = mediaList.find((item) => item.id === media);
// const filteredProducts = useMemo(() => {
//   return products.filter((product) => {
//     const specification = product.media[media];

//     if (!specification) return false;

//     if (filters.pressure.length > 0) {
//       const matchesPressure = filters.pressure.some((range) =>
//         isPressureInRange(specification.maxPressure, range)
//       );

//       if (!matchesPressure) return false;
//     }

//     return true;
//   });
// }, [products, media, filters]);
// const filteredProducts = useMemo(() => {
//   return getFilteredProducts(products, media, filters);
// }, [products, media, filters]);

// if (filteredProducts.length === 0) {
//   return null;
// }

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between rounded-xl border bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          {/* {mediaInfo?.icon && (
            <mediaInfo.icon className="h-6 w-6 text-[#0066B3]" />
          )} */}

          <h2 className="text-2xl font-bold text-slate-900">
            {mediaInfo?.label} Rotary Unions
          </h2>
        </div>

        <span className="rounded-full bg-[#0066B3] px-3 py-1 text-sm font-semibold text-white">
          {products.length}
        </span>
      </div>

      <ProductGrid
       products={products}
        selectedMedia={media}
      />
    </section>
  );
}