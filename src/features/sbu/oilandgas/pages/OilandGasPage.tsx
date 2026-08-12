import OGHero from "../components/OGHero";
// import OGProductsSection from "../components/OGProductsSection";
// import OGAbout from "../components/OGAbout";

import GlobalContact from "@/shared/component/GlobalContact";

import contactImage from "@/assets/images/rent&service/service.png";
import OGProductsSection from "../components/OGProductSection";
import OGAbout from "../components/OGAbout";

export default function OilandGasPage() {
  return (
    <main className="bg-[#F8FAFC]">
      {/* Hero */}
      <OGHero />

      {/* Products & Principals */}
      <section className="mt-6">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-slate-900">
              Products & Principals
            </h2>

            {/* <p className="mt-4 text-lg text-slate-600">
              Premium engineering solutions from globally recognized
              manufacturers for drilling, production, fluid handling,
              transmission and oil & gas operations.
            </p> */}
          </div>

          <OGProductsSection />

          <OGAbout />
        </div>
      </section>

      {/* Contact */}
      <GlobalContact
        title="Let's Power Your Next Oil & Gas Project"
        description="Connect with our engineering specialists for product selection, technical consultation and complete project support."

        image={contactImage}
        processOptions={[
          "Onshore Drilling",
          "Offshore Platforms",
          "Pipeline Construction",
          "Refineries",
          "Petrochemical Plants",
          "LNG Facilities",
          "Tank Farms",
          "Waste Treatment",
        ]}
        productOptions={[
          "Composite Mats",
          "Tubing Rotators",
          "Industrial Pumps",
          "Drill Pipe Spinners",
          "Filtration Systems",
          "Gear Drives",
          "Hydraulic Nuts",
          "Retaining Rings",
        ]}
      />
    </main>
  );
}