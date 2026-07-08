import { ArrowRight } from 'lucide-react';
import Image, { StaticImageData } from 'next/image';

type BusinessModelCardProps = {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  image: StaticImageData;
};

export default function BusinessModelCard({
  badge,
  title,
  description,
  buttonText,
  image,
}: BusinessModelCardProps) {
  return (
    <button
      className="
        group
        relative
        h-[440px]
        w-full
        overflow-hidden
        rounded-3xl
        text-left
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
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
          transition-transform
          duration-700
          group-hover:scale-105
        "
      />

      {/* Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#061A33]/95
          via-[#061A33]/45
          to-[#061A33]/10
        "
      />

      {/* Content */}
      <div
        className="
          relative
          flex
          h-full
          flex-col
          justify-end
          p-7
        "
      >
        {/* Badge */}
        <span
          className="
            mb-4
            inline-block
            text-xs
            font-semibold
            uppercase
            tracking-[0.25em]
            text-[#F58220]
          "
        >
          {badge}
        </span>

        {/* Title */}
        <h3
          className="
            text-4xl
            font-bold
            leading-tight
            text-white
          "
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className="
            mt-4
            max-w-sm
            text-[17px]
            leading-8
            text-white/90
          "
        >
          {description}
        </p>

        {/* CTA */}
        <div className="mt-8">
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-white
              px-6
              py-3
              text-sm
              font-semibold
              text-[#0A2540]
              transition-all
              duration-300
              group-hover:gap-3
            "
          >
            {buttonText}

            <ArrowRight
              className="
                h-4
                w-4
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </span>
        </div>
      </div>
    </button>
  );
}