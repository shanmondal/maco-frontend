import Container from "@/shared/layout/Container";
import ProductSolutionCard from "@/features/home/components/ProductSolutionCard";
import { oilGasSolutions } from "../data/solution";

export default function OGProductsSection() {
  return (
    <section className="py-16">
      <Container>
         {/* <div className="mx-auto max-w-3xl text-center pb-10">
           

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Products & Principals
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Engineering solutions from globally recognized manufacturers for
              reliable industrial power transmission.
            </p>
          </div> */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {oilGasSolutions.solutions.map((solution) => (
            <ProductSolutionCard
              key={solution.id}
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