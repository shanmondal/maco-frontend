import { Mail, MapPin, Phone } from 'lucide-react';

type RegionalOffice = {
  city: string;
  address: string;
  phone: string;
  email: string;
};

type RegionalPresenceProps = {
  offices: RegionalOffice[];
};

export default function RegionalPresence({
  offices,
}: RegionalPresenceProps) {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#003B73] sm:text-4xl">
            Our Regional Offices in India
          </h2>

          <div className="mx-auto mt-4 h-1 w-12 bg-orange-400" />
        </div>

        {/* Offices */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <div
              key={office.city}
              className="
                group
                rounded-2xl
                border border-slate-200
                bg-white
                p-6
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#0066B3]/20
                hover:shadow-lg
              "
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F6FC] text-[#0066B3]">
                  <MapPin size={19} />
                </div>

                <h3 className="text-lg font-bold text-[#003B73]">
                  {office.city}
                </h3>
              </div>

              <p className="mt-5 min-h-[90px] text-sm leading-6 text-slate-600">
                {office.address}
              </p>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <Phone
                    size={16}
                    className="mt-0.5 shrink-0 text-[#0066B3]"
                  />
                  <span>{office.phone}</span>
                </div>

                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-[#0066B3]"
                  />
                  <span className="break-all">{office.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}