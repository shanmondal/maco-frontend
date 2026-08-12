// import Image from "next/image";
// import { ArrowRight } from "lucide-react";

// import heroImage from "@/assets/images/sbu/oilandgas/ogHero.png";

// import Container from "@/shared/layout/Container";
// import { Button } from "@/shared/ui/button";

// export default function OGHero() {
//   return (
//     <section className="relative overflow-hidden bg-slate-950">
//       {/* Background Image */}
//       <div className="absolute inset-0">
//         <Image
//           src={heroImage}
//           alt="Oil & Gas Solutions"
//           fill
//           priority
//           className="object-cover object-center"
//         />

//         {/* Dark Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/15" />
//       </div>

//       <Container className="relative z-10">
//         <div className="flex min-h-[560px] items-center py-24">
//           <div className="max-w-2xl">
//             <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold tracking-wide text-orange-300">
//               Oil & Gas Solutions
//             </span>

//             <h1 className="mt-6 text-5xl font-extrabold leading-tight text-white md:text-6xl">
//               Reliable Engineering
//               <br />
//               Solutions for the
//               <br />
//               <span className="text-orange-400">
//                 Oil & Gas Industry
//               </span>
//             </h1>

//             <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
//               Delivering world-class products from globally recognized
//               manufacturers for drilling, production, fluid handling,
//               transmission, filtration and critical oil & gas operations.
//             </p>

//             <div className="mt-10 flex flex-wrap gap-4">
//               <Button
//                 size="lg"
//                 className="h-12 rounded-full bg-orange-500 px-7 text-base font-semibold hover:bg-orange-600"
//               >
//                 Explore Principals
//                 <ArrowRight className="ml-2 h-4 w-4" />
//               </Button>

//               <Button
//                 size="lg"
//                 variant="outline"
//                 className="h-12 rounded-full border-white/30 bg-white/10 px-7 text-base text-white backdrop-blur hover:bg-white hover:text-slate-900"
//               >
//                 Contact Experts
//               </Button>
//             </div>

//             {/* Stats */}
//             <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
//               <div>
//                 <h3 className="text-3xl font-bold text-white">12+</h3>
//                 <p className="mt-1 text-sm text-slate-300">
//                   Global Principals
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-3xl font-bold text-white">20+</h3>
//                 <p className="mt-1 text-sm text-slate-300">
//                   Product Categories
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-3xl font-bold text-white">55+</h3>
//                 <p className="mt-1 text-sm text-slate-300">
//                   Years of Trust
//                 </p>
//               </div>

//               <div>
//                 <h3 className="text-3xl font-bold text-white">
//                   Pan India
//                 </h3>
//                 <p className="mt-1 text-sm text-slate-300">
//                   Service Network
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }


import Container from "@/shared/layout/Container";
import heroImage from "@/assets/images/sbu/oilandgas/ogHero.png";
import Image from "next/image";
export default function OGHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[420px]">
        {/* Background */}

        <Image
          src={heroImage}
          alt="Mining Solutions"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/60 to-transparent" />

        <Container className="relative z-10 flex h-full items-center">
          <div className="max-w-2xl text-white">
            {/* <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] backdrop-blur-sm">
              Mining Business Unit
            </span> */}

            <h1 className="mt-6 text-5xl font-bold leading-tight">
              Oil & Gas Solutions for
              <span className="block text-primary text-white">
                Safer & Smarter Operations
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
           Delivering world-class products from globally recognized
             manufacturers for drilling, production, fluid handling,
              transmission, filtration and critical oil & gas operations.
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}