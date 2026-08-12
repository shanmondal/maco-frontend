import Image from "next/image";
import Link from "next/link";

import Container from "@/shared/layout/Container";
import heroImage from "@/assets/images/sbu/access/access-hero.jpg";

export default function AccessHero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200">
      <div className="relative h-[500px]">
        {/* Background */}
        <Image
          src={heroImage}
          alt="Access Solutions"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071a35]/90 via-[#071a35]/65 to-transparent" />

        <Container className="relative z-10 flex h-full items-center">
          <div className="max-w-2xl text-white">
            {/* <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur">
              Access Solutions
            </span> */}

            <h1 className="mt-6 text-5xl font-bold leading-tight lg:text-6xl">
              Access Solutions
              <br />
              That Take You Higher.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">
              Rental, sales and engineering support for world-class access
              equipment and ground protection systems across industrial,
              infrastructure and energy projects.
            </p>

            {/* <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
               className="rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Rent Now
              </Link>

              <Link
                href="#core-solutions"
                className="rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Explore Solutions
              </Link>
            </div> */}

            {/* <div className="mt-10 flex items-center gap-2 text-sm text-white/70">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>SBU</span>
              <span>/</span>
              <span className="font-medium text-white">
                Access Solutions
              </span>
            </div> */}
          </div>
        </Container>
      </div>
    </section>
  );
}