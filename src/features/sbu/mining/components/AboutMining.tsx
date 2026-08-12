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
    value: "20+",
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

export default function AboutMining() {
  return (
    <section className="py-16 bg-[#EFF6FF]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Left */}
        <div>
          <span className=" bg-primary/10  py-2 text-xl font-bold uppercase tracking-[0.18em] text-primary">
            About Mining SBU
          </span>

          <h2 className="mt-5 text-md font-bold text-slate-900">
            Engineering Solutions Across the Entire Mining Value Chain
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-600">
            The Mining Strategic Business Unit (SBU) of Maco Corporation Pvt. Ltd. was formally established in 2005 to address the rapidly growing needs of the Indian mining sector. However, Maco’s involvement with the supply and servicing of high-quality mining spares dates back much earlier, positioning it as a key player in the industry well before the SBU’s inception. Today, the SBU is a leading provider of spare parts and services for both private and government mining companies in India.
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