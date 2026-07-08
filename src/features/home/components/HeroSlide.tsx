import { ArrowRight } from 'lucide-react';

import { Button } from '@/shared/ui/button';
import Image from 'next/image';
import { StaticImageData } from 'next/image';
type HeroSlideProps = {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: StaticImageData;
  primaryButton: string;
  secondaryButton: string;
};

export default function HeroSlide({
  badge,
  title,
  highlight,
  description,
  image,
  primaryButton,
  secondaryButton,
}: HeroSlideProps) {
  return (
    <>
      {/* ================= MOBILE ================= */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden rounded-b-3xl bg-[#FAFBFD]">
          {/* Background Image */}
          <Image
            src={image}
            alt={title}
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
              opacity-15
            "
          />

          {/* Content */}
          <div className="relative z-10 px-5 py-12">
            <div className="mb-5 flex items-center gap-3">
              <div className="h-[2px] w-10 bg-[#F58220]" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F58220]">
                {badge}
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[1.05] text-[#003B7A]">
              {title}

              <span className="mt-1 block text-[#F58220]">
                {highlight}
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-700">
              {description}
            </p>

            <div className="mt-8 space-y-3">
              <Button
                size="lg"
                className="
                  h-14
                  w-full
                  rounded-xl
                  bg-[#003B7A]
                  text-base
                  font-semibold
                "
              >
                {primaryButton}

                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="
                  h-14
                  w-full
                  rounded-xl
                  border-2
                  border-[#003B7A]
                  text-base
                  font-semibold
                  text-[#003B7A]
                "
              >
                {secondaryButton}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= DESKTOP ================= */}
      <div className="hidden lg:grid lg:grid-cols-[42%_58%] lg:items-center lg:gap-6 lg:py-20">
        {/* Left */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <div className="h-[2px] w-10 bg-[#F58220]" />

            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F58220]">
              {badge}
            </span>
          </div>

          <h1 className="max-w-xl text-7xl font-semibold leading-[1.05] text-[#003B7A]">
            {title}

            <span className="block text-[#F58220]">
              {highlight}
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-relaxed text-slate-600">
            {description}
          </p>

          <div className="mt-10 flex gap-4">
            <Button
              size="lg"
              className="
                h-14
                rounded-xl
                bg-[#003B7A]
                px-8
                text-base
                font-semibold
                shadow-lg
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-[#002D5A]
                text-white
              "
            >
              {primaryButton}

              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="
                h-14
                rounded-xl
                border-2
                border-[#003B7A]
                px-8
                text-base
                font-semibold
                text-[#003B7A]
                transition-all
                duration-300
                hover:bg-[#003B7A]
                hover:text-white
              "
            >
              {secondaryButton}
            </Button>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-end">
          <Image
            src={image}
            alt={title}
            className="
              w-full
              max-w-[950px]
              object-contain
              xl:scale-110
            "
          />
        </div>
      </div>
    </>
  );
}