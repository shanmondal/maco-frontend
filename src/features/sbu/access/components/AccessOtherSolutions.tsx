import Container from "@/shared/layout/Container";

import AccessOtherSolutionCard from "./AccessOtherSolutionCard";

import vacuworxLogo from "@/assets/logos/vacu-logo.webp";
import jmgLogo from "@/assets/logos/jmgLogo.png";

import vacuworxImage from "@/assets/images/sbu/access/vacuworx.jpg";
import jmgImage from "@/assets/images/sbu/access/jmg.jpg";

export default function AccessOtherSolutions() {
  return (
    <section className="py-5 bg-slate-50">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          {/* <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Specialized Equipment
          </span> */}

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Other Access Solutions
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Specialized lifting and industrial handling solutions engineered for
            demanding environments.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <AccessOtherSolutionCard
            logo={vacuworxLogo}
            image={vacuworxImage}
            title="Industrial Vacuum Lifters"
            description="Safe, fast and damage-free lifting systems for steel, precast, pipe handling and infrastructure projects."
            features={[
              "Steel Plates",
              "Concrete Panels",
              "Glass",
              "Pipes",
            ]}
            href="/solutions/vacuworx"
            overlay="blue"
          />

          <AccessOtherSolutionCard
            logo={jmgLogo}
            image={jmgImage}
            title="Electric Pick & Carry Cranes"
            description="Battery-powered self-propelled cranes designed for precision lifting in, warehouses and industrial facilities."
            features={[
              "Green Lifter",
              "Remote Control",
              "Mobile Crane",
              "Cabin Cruiser",
            ]}
            href="/solutions/jmg"
            overlay="dark"
          />
        </div>
      </Container>
    </section>
  );
}