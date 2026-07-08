import { ArrowRight } from 'lucide-react';
import Image, { StaticImageData } from 'next/image';

type ProductSolutionCardProps = {
  title: string;
  principal: string;
  description?: string;
  tags?: string[];
  image?: StaticImageData;
  logo?: StaticImageData;
};

export default function ProductSolutionCard({
  title,
  principal,
  description,
  tags = [],
  image,
  logo,
}: ProductSolutionCardProps) {
  return (
    <button
      className="
        group
        flex
        h-full
        max-h-[380px]
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        text-left
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#0066B3]/20
        hover:shadow-xl
      "
    >
      {/* Logo */}
      <div className="px-5 ">
        {/* {logo ? (
          <Image
            src={logo}
            alt={principal}
            className="h-10 w-auto object-contain"
          />
        ) : (
          <span className="text-xs font-semibold tracking-[0.2em] text-[#0066B3]">
            {principal}
          </span>
        )} */}
      </div>

      {/* Product Image */}
      <div
        className="
          flex
          h-[220px]
          w-full
        
          items-center
          justify-center
          overflow-hidden
          px-5
         
        "
      >
        {image ? (
          <Image
            src={image}
            alt={title}
            className="
             h-full
           
              transition-all
              duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <div className="text-sm text-slate-400">
            Product Image
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-5 pb-5">
        <h3
          className="
            text-xl
            font-bold
            leading-tight
            text-[#0A2540]
            transition-colors
            duration-300
            group-hover:text-[#0066B3]
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-3
            line-clamp-3
            text-sm
            leading-relaxed
            text-slate-600
          "
        >
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="
                  rounded-full
                  bg-slate-100
                  px-3
                  py-1
                  text-xs
                  font-medium
                  text-slate-600
                "
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-auto pt-6">
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-[#0066B3]/20
              px-4
              py-2
              text-sm
              font-semibold
              text-[#0066B3]
              transition-all
              duration-300
              group-hover:bg-[#0066B3]
              group-hover:text-white
            "
          >
            View Details

            <ArrowRight
              className="
                h-4
                w-4
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </div>
        </div>
      </div>
    </button>
  );
}