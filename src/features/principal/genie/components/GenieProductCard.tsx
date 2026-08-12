import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { GenieProduct } from "@/data/principals/genie/types";

type GenieProductCardProps = {
  product: GenieProduct;
};

const liftTypeLabels: Record<string, string> = {
  boom: "Boom",
  scissor: "Scissor",
  others: "Others",
};

export default function GenieProductCard({
  product,
}: GenieProductCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div
       
        className="relative flex h-[220px] items-center justify-center border-b border-slate-100 bg-white p-6"
      >
        <Image
          src={product.image}
          alt={product.model}
          width={320}
          height={220}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Model */}
        <Link
          href={`/principals/genie/products/${product.slug}`}
          className="text-2xl font-bold text-[#0066B3] transition-colors hover:text-[#004F8C]"
        >
          {product.model}
        </Link>

        {/* Lift Type */}
        <div className="mt-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-sm font-medium text-slate-500">
            Lift Type
          </span>

          <span className="text-sm font-semibold text-slate-700">
            {liftTypeLabels[product.liftType] ?? product.liftType}
          </span>
        </div>

        {/* Specifications */}
        <div className="mt-4 rounded-xl bg-slate-50 p-4">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-700">
            Specifications
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-slate-500">
                Max Working Height
              </span>

              <span className="text-right text-sm font-semibold text-slate-800">
                {product.maxWorkingHeightFt} ft
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-slate-500">
                Platform Capacity
              </span>

              <span className="text-right text-sm font-semibold text-slate-800">
                {product.platformCapacityKg} kg
              </span>
            </div>

            {product.maxHorizontalReachM !== undefined && (
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Horizontal Reach
                </span>

                <span className="text-right text-sm font-semibold text-slate-800">
                  {product.maxHorizontalReachM} m
                </span>
              </div>
            )}

            {product.powerSource && (
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-500">
                  Power Source
                </span>

                <span className="text-right text-sm font-semibold capitalize text-slate-800">
                  {product.powerSource}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Request Quote */}
        <Link
          href={`/principals/genie/products/${product.slug}`}
          className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00528F]"
        >
          Request Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}