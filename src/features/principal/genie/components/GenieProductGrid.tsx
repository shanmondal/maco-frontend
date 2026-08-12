import type { GenieProduct } from "@/data/principals/genie/types";

import GenieProductCard from "./GenieProductCard";

type GenieProductGridProps = {
  products: GenieProduct[];
};

export default function GenieProductGrid({
  products,
}: GenieProductGridProps) {
  if (!products.length) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-slate-800">
            No products found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Try selecting another lift type or adjusting your filters.
          </p>
        </div>
      </div>
    );
  }

  return (
      <div className="max-h-[900px] overflow-y-auto pr-2">
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <GenieProductCard
          key={`${product.id}-${product.subType}`}
          product={product}
        />
      ))}
    </div>
    </div>
  );
}