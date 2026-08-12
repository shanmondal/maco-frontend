import type { GenieProduct } from "@/data/principals/genie/types";

import GenieProductGrid from "./GenieProductGrid";

type GenieProductSectionProps = {
  title: string;
  products: GenieProduct[];
};

export default function GenieProductSection({
  title,
  products,
}: GenieProductSectionProps) {
  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">
          {title}
        </h2>

        <span className="rounded-full bg-[#0066B3] px-3 py-1 text-sm font-semibold text-white">
          {products.length}
        </span>
      </div>

      {/* Products */}
      <GenieProductGrid products={products} />
    </section>
  );
}