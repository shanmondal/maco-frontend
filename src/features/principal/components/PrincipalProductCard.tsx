import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Product } from "@/shared/types/sbu";

type ProductCardProps = {
  product: Product;
  featured?: boolean;
};

export default function PrincipalProductCard({
  product,
  featured = false,
}: ProductCardProps) {
  return (
    <div
      id={product.id}
      className={`
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        scroll-mt-24
        hover:-translate-y-1
        hover:shadow-lg
        ${featured ? "w-full" : ""}
      `}
    >
      {/* Header */}
      <div className="border-b border-slate-100 p-5 bg-[#00579A] rounded-t-2xl">
        <div className="flex items-start justify-between gap-4 ">
          <div>
         <h3
  className={`font-bold text-white ${
    featured ? "text-3xl" : "text-xl"
  }`}
>
              {product.title}
            </h3>
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            {product.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[#0066B3]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div
  className={`grid gap-8 p-6 ${
    featured
      ? "lg:grid-cols-[320px_1fr]"
      : "lg:grid-cols-[180px_1fr]"
  }`}
>
        {/* Image */}
        <div className="flex items-center justify-center">
         <Image
  src={product.image}
  alt={product.title}
  className={`w-auto object-contain ${
    featured ? "h-72" : "h-40"
  }`}
/>
        </div>

        {/* Content */}
        <div className="flex flex-col">
          <p
  className={`leading-7 text-slate-600 ${
    featured ? "text-base" : "text-sm"
  }`}
>
            {product.description}
          </p>

          {product.features && product.features.length > 0 && (
            <div className="mt-5">
              <h4 className="mb-3 font-semibold text-slate-900">
                Key Features
              </h4>

              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#0066B3]" />

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            className="
              mt-6
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-lg
              bg-[#0066B3]
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-[#005092]
            "
          >
            Request Quote

            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}