import type { JointVenture } from '@/shared/types/joint-venture';

type JointVentureServicesProps = {
  jointVenture: JointVenture;
};

export default function JointVentureServices({
  jointVenture,
}: JointVentureServicesProps) {
  return (
    <section className="bg-[#f8fafc] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f58220]">
            What We Offer
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#0b1f3a] sm:text-4xl">
            Products & Services
          </h2>
        </div>

        {/* Services */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jointVenture.productsAndServices.map((service, index) => (
            <div
              key={`${service}-${index}`}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b6db3] text-sm font-semibold text-white">
                {index + 1}
              </span>

              <p className="text-sm font-medium leading-6 text-slate-700">
                {service}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}