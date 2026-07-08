import Image from "next/image";
import heroImage from "@/assets/images/sbu/drives-transmission/hero.jpg";

export default function DTHero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50">
      <div className="absolute  z-10" />

      <div className="relative h-[340px]">
        <Image
          src={heroImage}
          alt="Drives & Transmission"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 z-20">
          <div className="container mx-auto flex h-full items-center px-4">
            <div className="max-w-xl pl-20">
             

              <h1 className="text-5xl font-bold leading-tight text-slate-200">
                Drives &
                <br />
                Transmission
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-300">
                High-performance power transmission products from
                world-leading manufacturers, delivering reliability,
                efficiency and long service life for demanding industrial
                applications.
              </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}