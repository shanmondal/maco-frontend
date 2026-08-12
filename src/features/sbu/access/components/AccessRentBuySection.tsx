import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import Container from "@/shared/layout/Container";

const features = [
  "Short-term Rental",
  "Long-term Rental",
  "Equipment Purchase",
  "Service & Support",
];

export default function AccessRentBuySection() {
  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0A2D63] to-[#11458F] shadow-xl">
          <div className="grid gap-10 p-10 lg:grid-cols-[1.5fr_auto] lg:items-center lg:p-14">
            {/* Left */}

            <div>
              <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white/80">
                Flexible Solutions
              </span>

              <h2 className="mt-5 text-4xl font-bold text-white">
                Rent or Buy?
              </h2>

              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">
                Choose the option that best fits your project. MACO provides
                rental, purchase and complete support for access equipment
                across India.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {features.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-green-400"
                    />

                    <span className="font-medium text-white">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}

            <div className="flex justify-center lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-5 text-lg font-semibold text-primary transition hover:scale-105"
              >
                Enquire Now

                <ArrowRight size={22} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}