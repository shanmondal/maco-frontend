import Container from '@/shared/layout/Container';

import BusinessModelCard from './BusinessModelCard';

import buyImage from '@/assets/images/rent&service/products.png';
import rentImage from '@/assets/images/rent&service/rent.png';
import serviceImage from '@/assets/images/rent&service/service.png';

export default function BusinessModelsSection() {
  return (
    <section className="bg-white py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F58220]">
            What We Do
          </span>

          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#F58220]" />

          <h2 className="mt-6 text-4xl font-bold text-[#0A2540] lg:text-5xl">
            Buy, Rent & Service
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Complete industrial solutions—from equipment procurement and rental
            to engineering projects and lifecycle support.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <BusinessModelCard
            badge="Acquisition"
            title="Buy Equipment"
            description="Access world-class industrial equipment and engineered components from over 35 global principals."
            buttonText="Explore Products"
            image={buyImage}
          />

          <BusinessModelCard
            badge="Flexibility"
            title="Rental Solutions"
            description="Flexible rental solutions for aerial work platforms, HDPE mats and specialized industrial equipment."
            buttonText="Explore Rentals"
            image={rentImage}
          />

          <BusinessModelCard
            badge="Expertise"
            title="Projects & Services"
            description="Engineering consultancy, EPC execution, maintenance and after-sales support for mission-critical industries."
            buttonText="Explore Services"
            image={serviceImage}
          />
        </div>
      </Container>
    </section>
  );
}