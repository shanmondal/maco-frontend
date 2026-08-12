"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { GenieProduct } from "@/data/principals/genie/types";

type GenieLiftTabsProps = {
  products: GenieProduct[];
};

const liftTypes = [
  {
    id: "all",
    label: "All",
    href: "/principals/genie",
  },
  {
    id: "boom",
    label: "Boom Lifts",
    href: "/principals/genie/boom-lifts",
  },
  {
    id: "scissor",
    label: "Scissor Lifts",
    href: "/principals/genie/scissor-lifts",
  },
  {
    id: "others",
    label: "Others Lifts",
    href: "/principals/genie/others-lifts",
  },
] as const;

const liftLabels: Record<string, string> = {
  articulated: "Articulated Boom Lifts",
  telescopic: "Telescopic Boom Lifts",

  standard: "Standard Scissor Lifts",
  "rough-terrain": "Rough Terrain Scissor Lifts",

  "aerial-work-platforms": "Aerial Work Platforms",
  "vertical-mast-lifts": "Vertical Mast Lifts",
  "xtra-capacity": "Xtra Capacity",
};

export default function GenieLiftTabs({
  products,
}: GenieLiftTabsProps) {
  const pathname = usePathname();
useEffect(() => {
  const tabs = document.getElementById("genie-lift-tabs");

  if (!tabs) return;

  tabs.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, [pathname]);
  /*
   * Determine the active main lift type
   *
   * /principals/genie              -> all
   * /principals/genie/boom-lifts   -> boom
   * /principals/genie/scissor-lifts -> scissor
   * /principals/genie/others-lifts -> others
   */
const activeType =
  liftTypes.find((type) => {
    // "All" should only match the exact Genie URL
    if (type.id === "all") {
      return pathname === type.href;
    }

    // Other lift types can also match their subtype URLs
    return (
      pathname === type.href ||
      pathname.startsWith(`${type.href}/`)
    );
  })?.id ?? "all";

  /*
   * Get only the subtypes that actually exist
   * for the current lift type.
   */
  const subTypes =
    activeType === "all"
      ? []
      : Array.from(
          new Set(
            products
              .filter(
                (product) => product.liftType === activeType
              )
              .map((product) => product.subType)
          )
        );

  const activeMainType = liftTypes.find(
    (type) => type.id === activeType
  );

  return (
    <section className="w-full" id="genie-lift-tabs">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        {/* Main Lift Type Tabs */}
        <div className="flex gap-3 overflow-x-auto">
          {liftTypes.map((type) => {
            const active = activeType === type.id;

            return (
          <Link
  key={type.id}
  href={type.href}
  scroll={false}
                className={`whitespace-nowrap rounded-full border px-6 py-3 text-sm font-semibold transition-all ${
                  active
                    ? "border-[#0066B3] bg-[#0066B3] text-white shadow-md"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#0066B3] hover:text-[#0066B3]"
                }`}
              >
                {type.label}
              </Link>
            );
          })}
        </div>

        {/* Sub Type Tabs */}
        {subTypes.length > 0 && activeMainType && (
          <div className="mt-5 flex gap-3 overflow-x-auto border-t border-slate-100 pt-5">
            {subTypes.map((subType) => {
              const href = `${activeMainType.href}/${subType}`;
              const active = pathname === href;

              return (
             <Link
  key={subType}
  href={href}
  scroll={false}
                  className={`whitespace-nowrap rounded-lg border px-5 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? "border-[#0066B3] bg-blue-50 text-[#0066B3]"
                      : "border-slate-200 text-slate-600 hover:border-[#0066B3] hover:text-[#0066B3]"
                  }`}
                >
                  {liftLabels[subType] ?? subType}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}