import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type AccessSolutionCardProps = {
  logo: StaticImageData;
  image: StaticImageData;

  title: string;
  subtitle: string;
  description: string;

  features: string[];
  highlights: string[];

  href: string;

  overlay?: "blue" | "dark";
};

export default function AccessSolutionCard({
  logo,
  image,
  title,
  subtitle,
  description,
  features,
  highlights,
  href,
  overlay = "blue",
}: AccessSolutionCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Hero */}
      <div className="relative h-[540px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-700 group-hover:scale-105 absolute left-0"
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 ${
            overlay === "blue"
              ? "bg-gradient-to-r from-[#0B3A74]/90 via-[#0B3A74]/70 to-transparent"
              : "bg-gradient-to-r from-black/85 via-black/60 to-transparent"
          }`}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col p-8 text-white">
          {/* Logo */}
          <div className=" w-full"> <Image
            src={logo}
            alt={title}
            className="h-10 W-40  size-22 object-contain "
          /></div>
         

          <div className="mt-7">
            <h3 className="text-3xl font-bold">{title}</h3>

            <p className="mt-1 text-lg font-medium text-white/90">
              {subtitle}
            </p>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/85">
              {description}
            </p>
          </div>

          {/* Features */}
          <div className="mt-8 space-y-3">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-green-400"
                />

                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="mt-8">
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:gap-3"
            >
              Explore Products

              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="flex-1" />
        </div>

        {/* Bottom Strip */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/25 backdrop-blur-md">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {highlights.map((item) => (
              <div
                key={item}
                className="px-4 py-4 text-center text-sm font-medium text-white "
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}