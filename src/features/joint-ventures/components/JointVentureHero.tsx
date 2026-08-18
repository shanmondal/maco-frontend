import Image from 'next/image';
import type { JointVenture } from '@/shared/types/joint-venture';

type JointVentureHeroProps = {
  jointVenture: JointVenture;
};

export default function JointVentureHero({
  jointVenture,
}: JointVentureHeroProps) {
  return (
    <section className="relative min-h-[420px] overflow-hidden">
      {/* Background */}
      {jointVenture.heroImage && (
        <Image
          src={jointVenture.heroImage}
          alt={jointVenture.name}
          fill
          priority
          className="object-fit"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#07182d]/75" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[420px] max-w-7xl items-center px-6 py-16 lg:px-8">
        <div className="max-w-3xl text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#f58220]">
            Joint Venture
          </p>

          {jointVenture.logo && (
            <div className="mb-6">
              <Image
                src={jointVenture.logo}
                alt={`${jointVenture.name} logo`}
                width={220}
                height={80}
                className="h-auto max-h-20 w-auto object-contain"
              />
            </div>
          )}

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {jointVenture.name}
          </h1>

          <p className="mt-4 text-xl font-medium text-white/90">
            {jointVenture.tagline}
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            {jointVenture.description}
          </p>
        </div>
      </div>
    </section>
  );
}