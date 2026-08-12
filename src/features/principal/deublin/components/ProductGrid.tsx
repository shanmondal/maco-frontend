import type {
  DeublinProduct,
  MediaType,
} from "@/data/principals/deublin/types";

import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: DeublinProduct[];
  selectedMedia: MediaType | "all";
};

export default function ProductGrid({
  products,
  selectedMedia,
}: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
        <h3 className="text-xl font-semibold text-slate-700">
          No products found
        </h3>

        <p className="mt-2 text-slate-500">
          Try selecting another media.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">
          Rotary Union Models
        </h2>

        <p className="text-sm text-slate-500">
          {products.length} Products
        </p>
      </div> */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            selectedMedia={selectedMedia}
          />
        ))}
      </div>
    </section>
  );
}