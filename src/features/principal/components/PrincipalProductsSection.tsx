import { StaticImageData } from "next/image";
import PrincipalProductCard from "./PrincipalProductCard";

interface Product {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  tags?: string[];
  features?: string[];
}

interface PrincipalProductsSectionProps {
  title?: string;
  description?: string;
  products: Product[];
}

export default function PrincipalProductsSection({
  title = "Products",
  description = "Explore our complete product range from this principal.",
  products,
}: PrincipalProductsSectionProps) {
  const isSingleProduct = products.length === 1;

  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-4xl font-bold text-slate-900">
          {title}
        </h2>

        <p className="mt-4 text-lg text-slate-600">
          {description}
        </p>
      </div>

      <div
        className={`mt-14 ${
          isSingleProduct
            ? "max-w-full"
            : "grid gap-8 sm:grid-cols-1 xl:grid-cols-2"
        }`}
      >
        {products.map((product) => (
          <PrincipalProductCard
            key={product.id}
            product={product}
            featured={isSingleProduct}
          />
        ))}
      </div>
    </section>
  );
}