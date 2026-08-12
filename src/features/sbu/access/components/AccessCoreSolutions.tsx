import Container from "@/shared/layout/Container";
import genieLogo from "@/assets/logos/genie_logo_white.png"
import AccessSolutionCard from "./AccessSolutionCard";
import npkLogo from "@/assets/logos/npk-hover.svg"
import genieImage from "@/assets/images/sbu/access/genie.jpg";
// import newparkImage from "@/assets/images/sbu/access/newpark.jpg";

export default function AccessCoreSolutions() {
  return (
    <section
      id="core-solutions"
      className="py-20 pt-5 bg-slate-50"
    >
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Core Solutions
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Premium Access Equipment
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Industry-leading access solutions for construction,
            infrastructure, maintenance and industrial projects.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
              <AccessSolutionCard
  logo={genieLogo}
  image={genieImage}
  title="Aerial Work Platforms"
  subtitle="Rental & Sales"
  description="Industry-leading Genie aerial work platforms for height access, built for performance, reliability and operator safety."
  features={[
    "Boom Lifts",
    "Scissor Lifts",
    "Vertical Mast Lifts",
    "Telehandlers",
  ]}
  highlights={[
    "Large Rental Fleet",
    "Pan India Coverage",
    "Trained Operators",
  ]}
  href="/principals/genie"
  overlay="blue"
/>

      <AccessSolutionCard
  logo={npkLogo}
  image={genieImage}
  title="Heavy-Duty  Composite Mats"
  subtitle="Rental & Sales"
  description="Heavy Duty Composite Mats are the ultimate solution for temporary access that helps to provide safe and easy pathways to difficult terrains."
  features={[
    "Full Mats",
    "Half Mats",
    "Turning Mats",
   
  ]}
  highlights={[
    "Power utilities projects",
    "Construction projects",
    "Oil & Gas Exploration",
  ]}
  href="/principals/npki"
  overlay="dark"
/>
        </div>
      </Container>
    </section>
  );
}