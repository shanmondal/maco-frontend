import Image from "next/image";

import type { Solution } from "@/shared/types/sbu";

type GenieHeroProps = {
  principal: Solution;
};

export default function GenieHero({ principal }: GenieHeroProps) {
  return (
    <section className="relative h-[420px] w-full overflow-hidden">
      {/* Banner */}
      {principal.heroImage && (
        <Image
          src={principal.heroImage}
          alt={`${principal.principal} hero`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/45 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full max-w-7xl items-center px-6 xl:pl-20">
        <div className="max-w-3xl">
          {/* Logo + Heading */}
          {principal.logo && (
            <div className="flex  gap-4 ">
              <Image
                src={principal.logo}
                alt={principal.principal}
                width={50}
                className="h-auto w-30"
              />

              <h1 className="text-4xl font-bold leading-tight text-white">
                {principal.title}
              </h1>
            </div>
          )}

          {/* Description */}
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
            {principal.description}
          </p>

          {/* Stats */}
          {/* <div className="mt-8 flex gap-10">
            <div>
              <h3 className="text-3xl font-bold text-white">
                {principal.products?.length ?? 0}+
              </h3>

              <p className="text-sm text-slate-300">
                Lift Models
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">
                3
              </h3>

              <p className="text-sm text-slate-300">
                Lift Categories
              </p>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}