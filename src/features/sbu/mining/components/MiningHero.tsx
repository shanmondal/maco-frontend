import Container from "@/shared/layout/Container";
import miningHero from "@/assets/images/sbu/mining/hero.png";
import Image from "next/image";
export default function MiningHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[420px]">
        {/* Background */}

        <Image
          src={miningHero}
          alt="Mining Solutions"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-transparent" />

        <Container className="relative z-10 flex h-full items-center">
          <div className="max-w-2xl text-white">
            {/* <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] backdrop-blur-sm">
              Mining Business Unit
            </span> */}

            <h1 className="mt-6 text-5xl font-bold leading-tight">
              Mining Solutions for
              <span className="block text-primary text-white">
                Safer & Smarter Operations
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Engineering solutions for surface and underground mining,
              delivering world-class safety systems, wear parts, mechanical
              components and digital mining technologies.
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}