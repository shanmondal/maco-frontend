"use client";

import { useMemo, useState } from "react";
import GlobalContact from "@/shared/component/GlobalContact";

import ContactImage from "@/assets/images/rent&service/service.png";

import type { Solution } from "@/shared/types/sbu";

import DeublinHero from "../components/DeublinHero";
import MediaTabs from "../components/MediaTabs";
import ProductGrid from "../components/ProductGrid";
import ProductCatalog from "../components/ProductCatalog";
import SidebarFilters from "../components/SidebarFilters";
import { isPressureInRange } from "@/data/principals/deublin/filterHelpers";
import FAQSection from "@/shared/component/FAQSection";
import { deublinFAQs } from "@/data/FAQ/faq-deublin";
// import PrincipalAbout from "../../principal/components/PrincipalAbout";

type DeublinPageProps = {
    principal: Solution;
    media?: string;
};



export default function DeublinPage({
  principal,
  media,
}: DeublinPageProps) {
  const [filters, setFilters] = useState({
  pressure: [] as string[],
  temperature: [] as string[],
});
// const filteredProducts = useMemo(() => {
//   let result = principal.products ?? [];

//   // Pressure filtering
// if (filters.pressure.length) {
//   result = result.filter((product) => {
//     const specification = media
//       ? product.media[media]
//       : Object.values(product.media)[0];

//     if (!specification?.maxPressure) return false;

//     return filters.pressure.some((range) =>
//       isPressureInRange(specification.maxPressure, range)
//     );
//   });
// }

//   // Temperature filtering
//   if (filters.temperature.length) {
//     // TODO
//   }

//   return result;
// }, [principal.products, filters]);



  return (
    <main className="bg-slate-50 ">
      {/* Hero */}
      <DeublinHero principal={principal} />

      <div className=" px-4 py-12 space-y-10  w-full">
        {/* Media Tabs */}
       <MediaTabs
  basePath={`/principals/${principal.slug}`}
  selectedMedia={media}
/>

        {/* Products */}
<div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[300px_1fr]">
 <SidebarFilters
  filters={filters}
  onFiltersChange={setFilters}
/>

<ProductCatalog
    products={principal.products ?? []}
    media={media as any}
    filters={filters}
/>
</div>

        {/* About */}
        {/* <PrincipalAbout principal={principal} /> */}
      </div>
      {/* FAQ */}
            <FAQSection
  title="Frequently Asked Questions About Deublin Rotary Unions"
  faqs={deublinFAQs}
/>

      {/* Contact */}
      <GlobalContact
        title="Interested in DEUBLIN Products?"
        description="Get in touch with our product specialists for technical guidance, product selection, pricing and application support."
        image={ContactImage}
        processOptions={[]}
        productOptions={
          principal.products?.map((product) => product.model) ?? []
        }
      />

    </main>
  );
}