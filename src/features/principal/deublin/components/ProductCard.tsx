import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Button } from "@/shared/ui/button";

import type {
  DeublinProduct,
  MediaType,
} from "@/data/principals/deublin/types";

type ProductCardProps = {
  product: DeublinProduct;
  selectedMedia: MediaType | "all";
};

export default function ProductCard({
  product,
  selectedMedia,
}: ProductCardProps) {
  const media =
    selectedMedia === "all"
      ? Object.values(product.media)[0]
      : product.media[selectedMedia];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="flex h-34 items-center justify-center border-b border-slate-100   ">
        <Image
          src={product.image}
          alt={product.model}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 pt-0 relative">
        {/* Model */}
        <h3 className="text-xl font-bold tracking-wide text-[#0066B3]">
          {product.model}
        </h3>

        {/* Connections */}
        <div className="mt-5 space-y-0">
          <div className="flex justify-between gap-4  pb-2">
            <span className="text-sm font-medium text-slate-500">
              Rotor Connection
            </span>

            <span className="text-right text-sm font-semibold text-slate-700">
              {product.rotorConnection}
            </span>
          </div>

          <div className="flex justify-between gap-4   pb-2">
            <span className="text-sm font-medium text-slate-500">
              Housing Connection
            </span>

            <span className="text-right text-sm font-semibold text-slate-700">
              {product.housingConnection}
            </span>
          </div>
        </div>

        {/* Specifications */}
        {media && (
          <div className="mt-0 rounded-xl bg-slate-50 p-2 mb-6">
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-700">
              Specifications
            </h4>

            <div className="space-y-3">
              {media.maxFlow && (
                <SpecItem
                  label="Max Flow"
                  value={`${media.maxFlow} L/min`}
                />
              )}

              {media.maxPressure && (
                <SpecItem
                  label="Max Pressure"
                  value={`${media.maxPressure} bar`}
                />
              )}

              {media.maxTemperature && (
                <SpecItem
                  label="Max Temp."
                  value={`${media.maxTemperature}°C`}
                />
              )}

              {media.maxRPM && (
                <SpecItem
                  label="Max RPM"
                  value={media.maxRPM.toLocaleString()}
                />
              )}

              {media.passages && (
                <SpecItem
                  label="Passages"
                  value={media.passages}
                />
              )}
            </div>
          </div>
        )}

        {/* CTA */}
        <Button
          className="mt-1 w-[85%] rounded-xl bg-[#0066B3] hover:bg-[#00579A] xl:absolute bottom-2 left-6 "
        >
          Request Quote
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </article>
  );
}

type SpecItemProps = {
  label: string;
  value: string;
};

function SpecItem({ label, value }: SpecItemProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-slate-500">{label}</span>

      <span className="text-sm font-semibold text-slate-800">
        {value}
      </span>
    </div>
  );
}