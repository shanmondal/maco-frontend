import {
  CheckCircle2,
  Building2,
  Users,
  Globe2,
  Handshake,
  Award
} from "lucide-react";

const features = [
  "56+ years of trusted engineering excellence",
  "20+ leading global technology partners",
  "6 Joint Ventures for local manufacturing",
  "700+ professionals serving industries across India",
  "Solutions across every major steel plant operation",
  "EPC, supply, installation & after-sales support",
];

const stats = [
  {
    icon: Award,
    value: "56+",
    label: "Years of Excellence",
  },
  {
    icon: Users,
    value: "700+",
    label: "Professionals",
  },
  {
    icon: Globe2,
    value: "20+",
    label: "Global Partners",
  },
  {
    icon: Handshake,
    value: "6",
    label: "Joint Ventures",
  },
];

export default function DTabout() {
  return (
    <section className="py-16 pb-0 bg-[#EFF6FF]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Left */}
        <div>
          <span className=" bg-primary/10  py-2 text-xl font-bold uppercase tracking-[0.18em] text-primary">
            About Drives and Transmission SBU
          </span>

          <h2 className="mt-5 text-md font-bold text-slate-900">
           For Premium Mechanical Transmission Solutions
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-600">
          The Drives and Transmission SBU of Maco is one of the oldest departments of the company, with a strong foothold in mechanical transmission, power transmission and hydraulic transmission devices and services. What evolved as a partnership with Deublin Co., soon became a full-fledged SBU and, today, caters to some of the biggest names in industrial manufacturing, thus, directly and indirectly catering to a spectrum of industries, ranging from tire manufacturing to plastic polymer, solar power to heavy machinery manufacturing, and textile to rubber tubes, to name a few. The company majorly caters to Steel, Paper and such similar industries.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 text-orange-500"
                />

                <span className="text-sm leading-7 text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
{/* Right */}
<div className="grid grid-cols-2 gap-4 self-start">
  {stats.map((item) => {
    const Icon = item.icon;

    return (
      <div
        key={item.label}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
      >
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon size={22} />
          </div>

          <div>
            <p className="text-2xl font-bold leading-none text-slate-900">
              {item.value}
            </p>

            <p className="mt-1 text-sm text-slate-600">
              {item.label}
            </p>
          </div>
        </div>
      </div>
    );
  })}
</div>
      </div>
    </section>
  );
}