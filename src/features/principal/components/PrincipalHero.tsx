import Image, { StaticImageData } from "next/image";

interface PrincipalHeroProps {
  principal: {
    principal: string;
    title: string;
    description: string;
    logo?: StaticImageData;
    heroImage?: StaticImageData;
  };
}

export default function PrincipalHero({
  principal,
}: PrincipalHeroProps) {
  return (
    <section className="relative h-[380px] overflow-hidden ">
      {/* Background */}
      {principal.heroImage && (
      <Image
  src={principal.heroImage}
  alt={principal.principal}
  fill
  priority
  className="object-cover object-[78%_center]"
/>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-800/50" />

      {/* Content */}
      <div className="relative z-10 flex h-full lg:pt-15">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="max-w-2xl">
            {/* Logo */}
            {/* <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-4 shadow-xl">
              <Image
                src={principal.logo}
                alt={principal.principal}
                className="h-full w-full object-contain"
              />
            </div> */}

            {/* Principal */}
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
              Our Principal
            </p>

            {/* Title */}
            <h1 className="text-5xl flex gap-2 font-bold leading-tight text-white md:text-6xl">
              {principal.logo && (
                <div className=" flex h-20 w-20 items-center justify-center rounded-2xl bg-white  shadow-xl">
                  <Image
                    src={principal.logo}
                    alt={principal.principal}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              {principal.principal}
            </h1>

            {/* Subtitle */}
            <h2 className="mt-4 text-2xl font-semibold text-blue-300">
              {principal.title}
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              {principal.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}