// "use client";

// import { useState } from "react";

// import { steelProcesses } from "../data/steelProcess";
// import SteelProcessCard from "./SteelProcessCard";
// import { steelSolutions } from "../data/solutions";
// import { principalMap } from "@/data/principals";
// export default function SteelProcessSection() {
//   const [activeProcess, setActiveProcess] = useState(steelProcesses[0]);

//   const solutionMap = new Map(
//     steelSolutions.solutions.map((solution) => [solution.id, solution])
//   );

//   return (
//     <section className="bg-white py-12">
//       <div className="mx-auto max-w-9xl px-4 sm:px-6">
//         {/* Heading */}
//         <div className="mb-10 text-center">
//           <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-primary">
//             Manufacturing Process
//           </span>

//           <h2 className="text-3xl font-bold text-slate-900">
//             Steel Production Process
//           </h2>

//           <p className="mx-auto mt-3 max-w-2xl text-slate-600">
//             Select a production stage to explore the engineering solutions,
//             principals and products offered by MACO.
//           </p>
//         </div>

//         {/* Tabs */}
//         <div className="-mx-4 overflow-x-hidden px-4">
//           <div className="flex min-w-max gap-3 pb-2 lg:flex-wrap lg:justify-center">
//             {steelProcesses.map((process) => {
//               const active = process.id === activeProcess.id;

//               return (
//                 <button
//                   key={process.id}
//                   onClick={() => setActiveProcess(process)}
//                   className={`
//                     whitespace-nowrap rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300
//                     ${
//                       active
//                         ? "border-primary bg-primary bg-blue-900 text-white shadow-lg"
//                         : "border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary hover:shadow-md"
//                     }
//                   `}
//                 >
//                   {process.title}
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Principal Cards */}
//         <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
//           {activeProcess.principals.map((item) => {
//             const solution = solutionMap.get(item.solutionId);

//             if (!solution) return null;

//             return (
//               <SteelProcessCard
//                 key={solution.id}
//                 product={solution.products[0]?.title ?? solution.title}
//                 principalName={solution.principal}
//                 principalLogo={solution.logo}
//                 slug={solution.slug}
//                 applications={item.applications}
//                 image={solution.products[0]?.image}
//               />
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useState } from "react";

import { steelProcesses } from "../data/steelProcess";
import SteelProcessCard from "./SteelProcessCard";

import { principalMap } from "@/data/principals";

export default function SteelProcessSection() {
  const [activeProcess, setActiveProcess] = useState(steelProcesses[0]);

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-9xl px-4 sm:px-6">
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
          <div className="flex min-w-max gap-3 pb-2 lg:flex-wrap lg:justify-center">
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
                        ? "border-primary bg-primary bg-blue-900 text-white shadow-lg"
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

        {/* Principal Cards */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {activeProcess.principals.map((item) => {
            
            const principal = principalMap.get(item.principalId);
console.log(item.principalId);
console.log(principalMap.get(item.principalId));
            if (!principal) return null;

            return (
              <SteelProcessCard
                key={principal.id}
                product={ principal.title ?? principal.products?.[0]?.title }
                principalName={principal.principal}
                principalLogo={principal.logo}
                slug={principal.slug}
                applications={item.applications}
                image={principal.products?.[0]?.image}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}