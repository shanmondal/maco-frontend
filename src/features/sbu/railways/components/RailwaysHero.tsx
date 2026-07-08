import Container from "@/shared/layout/Container";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Flash Butt Welding",
  "Track Machines",
  "Air Compressor Overhauling",
  "Railway Maintenance Services",
];

export default function RailwaysHero() {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <Container>
        <div className="grid items-center gap-12 py-0 pt-0 lg:grid-cols-[0.95fr_1.25fr]">
          {/* Left */}
          <div>
            {/* <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary">
              Railway Business Unit
            </span> */}

            <h1 className="mt-0 text-3xl font-bold leading-tight text-slate-900">
             Railway SBU of Maco Corporation
              <span className="block text-primary">Solutions</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Specialized engineering products, maintenance services and turnkey
              solutions for Indian Railways, Metro Rail and industrial railway
              infrastructure.
            </p>

      <div className="mt-8 flex flex-wrap gap-3">
  {highlights.map((item) => (
    <div
      key={item}
      className="
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-slate-200
        bg-white
        px-4
        py-2.5
        text-sm
        font-medium
        text-slate-700
        shadow-sm
        transition-all
        duration-300
        hover:border-primary/30
        hover:bg-primary/5
        hover:shadow-md
      "
    >
      <CheckCircle2
        size={16}
        className="shrink-0 text-primary"
      />

      <span>{item}</span>
    </div>
  ))}
</div>

            {/* <div className="mt-10 flex flex-wrap gap-4">
              <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/90">
                Explore Solutions
                <ArrowRight size={18} />
              </button>

              <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-primary hover:text-primary">
                Contact Us
              </button>
            </div> */}
          </div>

          {/* Right */}
          <div className="overflow-hidden lg:mt-10 ">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-[430px] w-full object-cover"
            >
              <source
                src="/videos/railways/hero.mp4"
                type="video/mp4"
              />
            </video>
          </div>
        </div>
      </Container>
    </section>
  );
}