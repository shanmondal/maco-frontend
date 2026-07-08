import Image, { StaticImageData } from "next/image";
import { ArrowRight, Package } from "lucide-react";

type SteelProcessCardProps = {
  product: string;
  principal: {
    name: string;
    logo: StaticImageData;
  };
  application: string;
  image?: StaticImageData;
};

export default function SteelProcessCard({
  product,
  principal,
  application,
  image,
}: SteelProcessCardProps) {
  return (
    <article className="group max-h-[380px] flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="flex h-[120px] overflow-hidden relative  justify-center border-b border-slate-100   pt-0 bg-amber-200">
        {image ? (
          <Image
            src={image}
            alt={product}
            className="max-h-full w-auto object-contain transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex  h-full w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 text-slate-400">
            <Package size={34} />
            <span className="mt-3 text-sm font-medium">
              Product Image
            </span>
          </div>
        )}
          {/* Principal */}
        <div className="mb-5 flex h-14 items-center absolute left-0 top-0">
          <Image
            src={principal.logo}
            alt={principal.name}
            className="max-h-10 w-auto object-contain"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
      

        {/* Product */}
        <h3 className="mb-5 min-h-[36px]  text-xl font-bold leading-snug text-slate-900">
          {product}
        </h3>

        {/* Application */}
        <div className="flex-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Application :  <span className="text-sm leading-7 text-slate-600">
            {application}
          </span>
          </p>

         
        </div>

        <button className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-primary px-5 py-2.5 font-semibold text-primary transition-all hover:bg-primary hover:bg-slate-200/20 cursor-pointer">
          View Products
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}