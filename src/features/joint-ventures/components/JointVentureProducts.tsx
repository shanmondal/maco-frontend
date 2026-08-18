import Image from 'next/image';
import type { JointVenture } from '@/shared/types/joint-venture';

type JointVentureProductsProps = {
  jointVenture: JointVenture;
};

export default function JointVentureProducts({
  jointVenture,
}: JointVentureProductsProps) {
  return (
    <section className="bg-[#f8fafc] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f58220]">
            Solutions
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#0b1f3a] sm:text-4xl">
            Products & Solutions
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Explore the products and solutions offered by{' '}
            {jointVenture.name}.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {jointVenture.products.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">
                    No image available
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[#0b1f3a]">
                  {product.title}
                </h3>

                {product.description && (
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {product.description}
                  </p>
                )}

                <div className="mt-4 h-0.5 w-10 bg-[#f58220] transition-all duration-300 group-hover:w-16" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}