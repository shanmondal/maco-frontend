import { railwaySolutions } from "../data/solutions";

import ProductSolutionCard from "@/features/home/components/ProductSolutionCard";
import Container from "@/shared/layout/Container";

export default function RailwaysProductsSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Products & Principals
          </span>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Railway Engineering Solutions
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Global railway technologies and maintenance solutions for rolling
            stock, track infrastructure and workshop operations.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {railwaySolutions.solutions.map((solution,index) => (
              <ProductSolutionCard
           key={index}
                                       title={solution.title}
                                       principal={solution.principal}
                                       description={solution.description}
                                       tags={solution.tags}
                                       image={solution.image}
                                       logo={solution.logo}
                                         slug={solution.slug}
                                     />
                     
          ))}
        </div>
      </Container>
    </section>
  );
}