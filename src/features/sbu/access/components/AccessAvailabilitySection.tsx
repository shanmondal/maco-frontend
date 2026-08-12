import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

import Container from "@/shared/layout/Container";

const equipment = [
  {
    name: "Genie Aerial Work Platforms",
    rent: true,
    buy: true,
  },
  {
    name: "HDPE Ground Protection Mats",
    rent: true,
    buy: true,
  },
  {
    name: "Industrial Vacuum Lifters",
    rent: false,
    buy: true,
  },
  {
    name: "Electric Pick & Carry Cranes",
    rent: false,
    buy: true,
  },
  {
    name: "Portable Lighting Towers",
    rent: true,
    buy: true,
  },
];

function Status({ value }: { value: boolean }) {
  return value ? (
    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-green-100">
      <Check className="h-5 w-5 text-green-600" />
    </div>
  ) : (
    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
      <X className="h-5 w-5 text-slate-400" />
    </div>
  );
}

export default function AccessAvailabilitySection() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
          {/* LEFT CARD */}

          <div className="rounded-3xl bg-gradient-to-br from-[#0B3F87] to-[#0B3F87] p-8 text-white shadow-xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Flexible Options
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight">
              Rent or Buy?
            </h2>

            <p className="mt-5 leading-7 text-white/85">
              Flexible rental and purchase options for every stage of your
              project, backed by nationwide support from MACO.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Short & Long Term Rental",
                "Equipment Purchase",
                "Pan India Delivery",
                "After Sales Support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur"
                >
                  <Check className="h-4 w-4 text-green-300" />

                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-xl text-black/60 bg-white px-6 py-3 font-semibold text-primary transition hover:gap-3"
            >
              Enquire Now

              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* RIGHT CARD */}

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <div className="border-b bg-slate-100 px-8 py-6">
              <h3 className="text-2xl font-bold text-slate-900">
                Equipment Availability
              </h3>

              <p className="mt-2 text-slate-600">
                Check whether each equipment category is available for rental or
                purchase.
              </p>
            </div>

            <div className="grid grid-cols-[2fr_130px_130px] border-b bg-white text-center font-semibold text-slate-700">
              <div className="px-8 py-5 text-left">
                Equipment
              </div>

              <div className="border-l py-5">
                RENT
              </div>

              <div className="border-l py-5">
                BUY
              </div>
            </div>

            {equipment.map((item, index) => (
              <div
                key={item.name}
                className={`grid grid-cols-[2fr_130px_130px] items-center transition hover:bg-slate-50 ${
                  index !== equipment.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="px-8 py-6">
                  <div className="font-semibold text-slate-800">
                    {item.name}
                  </div>
                </div>

                <div className="border-l py-5">
                  <Status value={item.rent} />
                </div>

                <div className="border-l py-5">
                  <Status value={item.buy} />
                </div>
              </div>
            ))}

            <div className="border-t bg-slate-50 px-8 py-5">
              <p className="text-sm text-slate-500">
                Looking for a customized rental package or bulk purchase?
                Contact our team for project-specific recommendations.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}