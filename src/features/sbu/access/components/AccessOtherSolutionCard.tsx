import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Props = {
  logo: StaticImageData;
  image: StaticImageData;

  title: string;
  description: string;

  features: string[];

  href: string;

  overlay?: "blue" | "dark";
};

export default function AccessOtherSolutionCard({
  logo,
  image,
  title,
  description,
  features,
  href,
  overlay = "blue",
}: Props) {
  return (
    <article className="group overflow-hidden rounded-3xl shadow-lg">
      <div className="relative h-[470px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />

        <div
          className={`absolute inset-0 ${
            overlay === "blue"
              ? "bg-gradient-to-r from-[#082F63]/90 via-[#082F63]/70 to-black/20"
              : "bg-gradient-to-r from-black/90 via-black/70 to-black/30"
          }`}
        />

        <div className="absolute inset-0 flex flex-col p-8">
          <Image
            src={logo}
            alt=""
            className="h-10 w-auto object-contain"
          />

          <h3 className="mt-8 max-w-sm text-4xl font-bold text-white">
            {title}
          </h3>

          <p className="mt-5 max-w-sm leading-7 text-white/90">
            {description}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 backdrop-blur"
              >
                <CheckCircle2
                  size={16}
                  className="text-green-400"
                />

                <span className="text-sm font-medium text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="flex-1" />

          <Link
            href={href}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:gap-3"
          >
            Explore Products

            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}