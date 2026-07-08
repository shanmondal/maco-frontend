import { productCategories } from "@/data/productSolutions";
import ProductSolutionCard from "@/features/home/components/ProductSolutionCard";

import Container from "@/shared/layout/Container";

export default function DTProductsSection() {
  const category = productCategories.find(
    (item) => item.id === "drives-transmission"
  );

  if (!category) return null;

  return (
    <section className="py-16">
      <Container>
        {/* <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Products
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Drives & Transmission Solutions
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            World-leading manufacturers delivering reliable power transmission
            products for demanding industrial applications.
          </p>
        </div> */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {category.solutions.map((solution,index) => (
             <ProductSolutionCard
key={index}
                            title={solution.title}
                            principal={solution.principal}
                            description={solution.description}
                            tags={solution.tags}
                            image={solution.image}
                            logo={solution.logo}
                          />
          ))}
        </div>
      </Container>
    </section>
  );
}