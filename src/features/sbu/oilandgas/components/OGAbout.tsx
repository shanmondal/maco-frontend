import {
  Award,
  Fuel,
  ShieldCheck,
  Wrench,
  Globe2,
  Users,
} from "lucide-react";

const highlights = [
  "Serving India's leading refineries & oil companies",
  "50+ industrial products for Oil & Gas applications",
  "Fleet support for onshore drilling operations",
  "Global technology partnerships",
];

const stats = [
  {
    icon: Award,
    value: "55+",
    label: "Years of Experience",
  },
  {
    icon: Globe2,
    value: "12+",
    label: "Global Principals",
  },
  {
    icon: Fuel,
    value: "50+",
    label: "Industrial Products",
  },
  {
    icon: Users,
    value: "Pan India",
    label: "Service Network",
  },
];

export default function OGAbout() {
  return (
    <section className=" rounded-3xl border border-slate-200 bg-slate-50 p-8 lg:p-12">
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        {/* Left */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
            About Oil & Gas SBU
          </span>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Trusted Engineering Solutions for India&apos;s Oil & Gas Industry
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Maco&apos;s Oil & Gas Strategic Business Unit supplies premium equipment
            and engineering solutions to India&apos;s leading refineries, drilling
            contractors and petrochemical companies. With decades of industry
            experience, the division supports both public and private sector
            projects through world-class products, technical expertise and
            dependable after-sales service.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            Our capabilities extend across drilling operations, refining,
            filtration, transmission, fluid handling and heavy-duty industrial
            applications. Strong partnerships with globally recognized brands
            such as Eaton Filtration and Taim Weser enable us to deliver proven
            technologies that maximize reliability, safety and operational
            efficiency for every project.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
              >
                <ShieldCheck className="h-5 w-5 text-orange-500" />

                <span className="font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="flex max-h-50 flex-wrap  gap-5">
          {/* {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl w-[150px] border border-slate-200 bg-white p-2 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg "
              >
                <div className="mb-4 flex w-full h-10 items-center justify-center gap-4 rounded-xl bg-orange-100">
                  <Icon className="h-6 w-6 text-orange-500" />
                   <h3 className="text-xl font-bold text-slate-900">
                  {item.value}
                </h3>
                </div>

               

                <p className="mt-1 text-slate-600">
                  {item.label}
                </p>
              </div>
            );
          })} */}

          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white">
            <Wrench className="mb-4 h-10 w-10 text-orange-400" />

            <h3 className="text-xl font-semibold">
              Why Choose Maco?
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              From drilling rigs and refinery operations to filtration and
              heavy-duty process equipment, Maco combines premium global brands,
              engineering expertise and nationwide service support to deliver
              complete Oil & Gas solutions under one roof.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}