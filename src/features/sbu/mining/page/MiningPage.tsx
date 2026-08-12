import MiningHero from "@/features/sbu/mining/components/MiningHero";
import MiningProductsSection from "../components/MiningProductSection";
import AboutMining from "../components/AboutMining";
import GlobalContact from "@/shared/component/GlobalContact";
import steelContactImage from '@/assets/images/rent&service/service.png';
export default function MiningPage() {
  return (
    <main className="bg-white">
      <MiningHero />
      <MiningProductsSection/>
      <AboutMining/>
        <GlobalContact
        title="Let's Build The Future Of Mining Together"
        description="Get in touch with our mining engineering experts to discuss your requirements, equipment selection and project support."
        image={steelContactImage}
        processOptions={[
          'Raw Material Handling',
          'Blast Furnace',
          'Steel Melting Shop (SMS)',
          'Continuous Casting Plant',
          'Hot Strip Mill',
          'Cold Rolling Mill',
          'EOT Cranes',
          'Thin Slab Caster & Rolling Mill',
        ]}
        productOptions={[
          'Rotary Unions',
          'Cardan Shafts',
          'Industrial Couplings',
          'Gearboxes',
          'Hydraulic Buffers',
          'Industrial Clutches & Brakes',
          'Ladle Furnaces',
          'Torch Cutting Machines',
        ]}
      />
    </main>
  );
}