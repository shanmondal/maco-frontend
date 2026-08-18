// import Image, { StaticImageData } from "next/image";
// import { ArrowRight, Package } from "lucide-react";
// import Link from "next/link";

// type SteelProcessCardProps = {
//   product: string;
//   principal: {
//     name: string;
//     logo: StaticImageData;
//     slug: string;
//   };
//   applications: string[];
//   image?: StaticImageData;
// };

// export default function SteelProcessCard({
//   product,
//   principal,
//   applications,
//   image,
// }: SteelProcessCardProps) {
//   return (
//     <Link
//   href={`/principals/${principal.slug}`}
//   className="group block"
// >
//     <article className="group max-h-[380px] flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
//       {/* Product Image */}
//       <div className="flex h-[120px] overflow-hidden relative  justify-center border-b border-slate-100   pt-0 bg-amber-200">
//         {image ? (
//           <Image
//             src={image}
//             alt={product}
//             className="max-h-full w-auto object-contain transition duration-300 group-hover:scale-105"
//           />
//         ) : (
//           <div className="flex  h-full w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 text-slate-400">
//             <Package size={34} />
//             <span className="mt-3 text-sm font-medium">
//               Product Image
//             </span>
//           </div>
//         )}
//           {/* Principal */}
//         <div className="mb-5 flex h-14 items-center absolute left-0 top-0">
//           <Image
//             src={principal.logo}
//             alt={principal.name}
//             className="max-h-10 w-auto object-contain"
//           />
//         </div>
//       </div>

//       {/* Content */}
//       <div className="flex flex-1 flex-col p-6">
      

//         {/* Product */}
//         <h3 className="mb-5 min-h-[36px]  text-xl font-bold leading-snug text-slate-900">
//           {product}
//         </h3>

//         {/* Application */}
//         <div className="flex-1">
//           <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
//             Application :  <span className="text-sm leading-7 text-slate-600">
//             {applications}
//           </span>
//           </p>

         
//         </div>

//      <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-primary px-5 py-2.5 font-semibold text-primary transition-all group-hover:bg-slate-100">
//   View Products
//   <ArrowRight size={16} />
// </div>
//       </div>
//     </article>
//     </Link>
//   );
// }


import Image, { StaticImageData } from "next/image";
import { ArrowRight, Package } from "lucide-react";
import Link from "next/link";

type SteelProcessCardProps = {
  product: string;
  principalName: string;
  principalLogo?: StaticImageData;
  slug: string;
  applications: string[];
  image?: StaticImageData;
};

export default function SteelProcessCard({
  product,
  principalName,
  principalLogo,
  slug,
  applications,
  image,
}: SteelProcessCardProps) {
  return (
    <Link
      href={`/principals/${slug}`}
      className="group block"
    >
      <article className="group flex max-h-[380px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Product Image */}
        <div className="relative flex h-[120px] justify-center overflow-hidden border-b border-slate-100 bg-amber-200">
          {image ? (
            <Image
              src={image}
              alt={product}
              className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-slate-200 text-slate-400">
              <Package size={34} />
              <span className="mt-3 text-sm font-medium">
                Product Image
              </span>
            </div>
          )}

          {/* Principal Logo */}
          {principalLogo && (
            <div className="absolute left-4 top-4 flex h-14 items-center">
              <Image
                src={principalLogo}
                alt={principalName}
                className="max-h-10 w-auto object-contain"
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="mb-5 min-h-[36px] text-xl font-bold leading-snug text-slate-900">
            {product}
          </h3>

          <div className="flex-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Applications
            </p>

            <div className="flex flex-wrap gap-2">
              {applications.map((application) => (
                <span
                  key={application}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {application}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-primary px-5 py-2.5 font-semibold text-primary transition-all group-hover:bg-slate-100">
            View Products
            <ArrowRight size={16} />
          </div>
        </div>
      </article>
    </Link>
  );
}