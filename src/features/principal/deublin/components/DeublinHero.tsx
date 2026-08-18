import Image from "next/image";


import type { Solution } from "@/shared/types/sbu";


type DeublinHeroProps = {
  principal: Solution;
};

export default function DeublinHero({ principal }: DeublinHeroProps) {
  return (
    <section className="relative h-[400px] overflow-hidden">
      {/* Banner */}
      {principal.heroImage && (
        <Image
          src={principal.heroImage}
          alt={principal.principal}
          fill
          priority
          className="object-cover"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/45 to-transparent" />

      {/* Content */}
      <div className="relative z-10 xl:pl-20 flex h-full max-w-7xl items-center px-6 ">
        <div className="max-w-2xl">
          {/* Logo */}
          {principal.logo && (
            <div className="flex gap-4 items-center ">
              <Image
              src={principal.logo}
              alt={principal.principal}
              width={150}
              className=" h-auto w-20"
            />
             {/* Heading */}
          <h1 className="text-5xl font-bold leading-tight text-white">
            {principal.title}
          </h1>
            </div>
            
          )}

         

          {/* Description */}
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
            {principal.description}
          </p>

          {/* Stats */}
          <div className="mt-8 flex gap-10">
            <div>
              <h3 className="text-3xl font-bold text-white">
                {principal.products?.length ?? 0}+
              </h3>
              <p className="text-sm text-slate-300">
                Rotary Union Models
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">9</h3>
              <p className="text-sm text-slate-300">
                Supported Media
              </p>
            </div>
          </div>

     
        </div>
      </div>
    </section>
  );
}