"use client";

import { useState } from "react";

import { steelProcesses } from "../data/steelProcess";
import SteelProcessTable from "./SteelProcessTable";
import SteelProcessCard from "./SteelProcessCard";

export default function SteelProcessSection() {
  const [activeProcess, setActiveProcess] = useState(steelProcesses[0]);

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-9xl px-4 sm:px-6 ">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-primary">
            Manufacturing Process
          </span>

          <h2 className="text-3xl font-bold text-slate-900">
            Steel Production Process
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Select a production stage to explore the engineering solutions,
            principals and products offered by MACO.
          </p>
        </div>

        {/* Tabs */}
        <div className="-mx-4 overflow-x-hidden px-4">
          <div className="flex min-w-max gap-3 pb-2 lg:flex-wrap lg:justify-center ">
            {steelProcesses.map((process) => {
              const active = process.id === activeProcess.id;

              return (
                <button
                  key={process.id}
                  onClick={() => setActiveProcess(process)}
                  className={`
                    whitespace-nowrap rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300

                    ${
                      active
                        ? "border-primary bg-primary text-white bg-blue-900 shadow-lg"
                        : "border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary hover:shadow-md"
                    }
                  `}
                >
                  {process.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Placeholder */}
         <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4 mt-10">
          {activeProcess.products.map((product) => (
          <SteelProcessCard
  key={product.product}
  product={product.product}
  principal={product.principal}
  application={product.application}
  image={product.image}
/>
          ))}
        </div>
      </div>
    </section>
  );
}