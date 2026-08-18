import Image from "next/image";
import { Package } from "lucide-react";

export type SteelProduct = {
  principal: {
    name: string;
    logo: any;
  };
  product: string;
  application: string;
  image?: any;
};

type SteelProcessTableProps = {
  title: string;
  products: SteelProduct[];
};

export default function SteelProcessTable({
  title,
  products,
}: SteelProcessTableProps) {
  return (
    <section className="mt-10">
      {/* <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold text-slate-900">{title}</h3>

        <p className="mt-2 text-slate-600">
          Engineering products and global principals for this process.
        </p>
      </div> */}

      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:block">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr className="border-b border-slate-200">
              <th className="w-44 px-6 py-5 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                Product
              </th>

              <th className="w-60 px-6 py-5 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                Product Name
              </th>

              <th className="w-52 px-6 py-5 text-center text-sm font-bold uppercase tracking-wide text-slate-700">
                Principal
              </th>

              <th className="px-6 py-5 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                Application Area
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((item, index) => (
              <tr
                key={index}
                className="border-b border-slate-100 transition hover:bg-blue-50/40"
              >
                {/* Product Image */}
                <td className="px-6 py-5">
                  {item.image ? (
                    <div className="relative h-24 w-24 overflow-hidden rounded-xl border bg-white">
                      <Image
                        src={item.image}
                        alt={item.product}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                  ) : (
                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50">
                      <Package
                        size={26}
                        className="mb-2 text-slate-400"
                      />
                      <span className="text-[10px] font-medium text-slate-400">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </td>

                {/* Product */}
                <td className="px-6 py-5">
                  <h4 className="font-semibold text-slate-900">
                    {item.product}
                  </h4>
                </td>

                {/* Principal */}
                <td className="px-6 py-5">
                  <div className="flex justify-center">
                    <Image
                      src={item.principal.logo}
                      alt={item.principal.name}
                      width={130}
                      height={60}
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                </td>

                {/* Application */}
                <td className="px-6 py-5">
                  <p className="leading-7 text-slate-600">
                    {item.application}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="space-y-5 lg:hidden">
        {products.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start gap-4">
              {item.image ? (
                <div className="relative h-20 w-20 overflow-hidden rounded-xl border">
                  <Image
                    src={item.image}
                    alt={item.product}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50">
                  <Package
                    size={24}
                    className="text-slate-400"
                  />
                </div>
              )}

              <div className="flex-1">
                <h4 className="text-lg font-bold text-slate-900">
                  {item.product}
                </h4>

                <div className="mt-3">
                  <Image
                    src={item.principal.logo}
                    alt={item.principal.name}
                    width={120}
                    height={50}
                    className="h-10 w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 border-t pt-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Application
              </p>

              <p className="mt-2 leading-7 text-slate-600">
                {item.application}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}