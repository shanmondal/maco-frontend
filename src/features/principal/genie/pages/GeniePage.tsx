"use client";

import { usePathname } from "next/navigation";

import type { Solution } from "@/shared/types/sbu";

import { genieProducts } from "@/data/principals/genie/products";

import GenieHero from "../components/GenieHero";
import GenieLiftTabs from "../components/GenieLiftTabs";
import GenieProductSection from "../components/GenieProductSection";
import { getFilteredProducts } from "@/data/principals/genie/filterHelpers";
import type { GenieFilters } from "@/data/principals/genie/types";
import GenieSidebarFilters from "../components/GenieSidebarFilters";
import { useState } from "react";
import FAQSection from "@/shared/component/FAQSection";
import { faqs } from "@/data/FAQ/faq-awp";
type GeniePageProps = {
  principal: Solution;
};

export default function GeniePage({
  principal,
}: GeniePageProps) {
  const pathname = usePathname();
  const [filters, setFilters] = useState<GenieFilters>({
  workingHeight: [],
  horizontalReach: [],
  platformCapacity: [],
  powerSource: [],
  machineWidth: [],
  machineLength: [],
});
  const pathParts = pathname.split("/").filter(Boolean);

  /*
   * Expected routes:
   *
   * /principals/genie
   * /principals/genie/boom-lifts
   * /principals/genie/boom-lifts/articulated
   */

  const liftRoute = pathParts[2];
  const subTypeRoute = pathParts[3];

  const liftTypeMap: Record<string, "boom" | "scissor" | "others"> = {
    "boom-lifts": "boom",
    "scissor-lifts": "scissor",
    "others-lifts": "others",
  };

  const currentLiftType = liftRoute
    ? liftTypeMap[liftRoute]
    : undefined;

  let filteredProducts = genieProducts;
  let title = "All Genie Lifts";

  /*
   * Main lift type filtering
   */
  if (currentLiftType) {
    filteredProducts = genieProducts.filter(
      (product) => product.liftType === currentLiftType
    );

    if (currentLiftType === "boom") {
      title = "Boom Lifts";
    }

    if (currentLiftType === "scissor") {
      title = "Scissor Lifts";
    }

    if (currentLiftType === "others") {
      title = "Others Lifts";
    }
  }

  /*
   * Subtype filtering
   */
  if (currentLiftType && subTypeRoute) {
    filteredProducts = filteredProducts.filter(
      (product) => product.subType === subTypeRoute
    );

    const subtypeLabel = subTypeRoute
      .split("-")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join(" ");

    title = subtypeLabel;
  }


filteredProducts = getFilteredProducts(
  filteredProducts,
  filters
);
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <GenieHero principal={principal} />

      {/* Lift Types + Products */}
    {/* Lift Types + Products */}
<section className="mx-auto max-w-7xl px-6 py-12">
  <GenieLiftTabs products={genieProducts} />

  <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
    {/* Sidebar Filters */}
    <aside>
      <GenieSidebarFilters
        filters={filters}
        onChange={setFilters}
      />
    </aside>

    {/* Products */}
    <div className="min-w-0">
      <GenieProductSection
        title={title}
        products={filteredProducts}
      />
    </div>
  
  </div>
</section>
  {/* FAQ */}
    <FAQSection
  title="Frequently Asked Questions About Mobile Elevated Work Platforms"
  faqs={faqs}
/>
    </main>
  );
}