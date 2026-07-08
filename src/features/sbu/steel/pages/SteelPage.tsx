import GlobalContact from '@/shared/component/GlobalContact';
import SteelAbout from '../components/SteelAbout';
import SteelHero from '../components/SteelHero';
import SteelProcessSection from '../components/SteelProcessSection';
import steelContactImage from '@/assets/images/rent&service/service.png';

export default function SteelPage() {
  return (
    <>
      <SteelHero />
      <SteelProcessSection />
      <SteelAbout />
      <GlobalContact
        title="Let's Build The Future Of Steel Together"
        description="Get in touch with our steel engineering experts to discuss your requirements, equipment selection and project support."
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
    </>
  );
}
