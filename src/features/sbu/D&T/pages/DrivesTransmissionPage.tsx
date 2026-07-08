import DTHero from '../components/DTHero';
import GlobalContact from '@/shared/component/GlobalContact';
import steelContactImage from '@/assets/images/rent&service/service.png';
import DTProductsSection from '../components/DTProductsSection';
import DTabout from '../components/DTabout';
export default function DrivesTransmissionPage() {
  return (
    <main className="bg-white">
      <DTHero />

      {/* Products */}
      {/* Next: DTProductsSection */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
           

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Products & Principals
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Engineering solutions from globally recognized manufacturers for
              reliable industrial power transmission.
            </p>
          </div>

          <DTProductsSection/>
          <DTabout/>
        </div>
      </section>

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
    </main>
  );
}
