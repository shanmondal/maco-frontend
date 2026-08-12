// saldotecnica
import { Solution } from "@/shared/types/sbu";

import saldotecnicaHero from "@/assets/images/principles/saldotecnica/saldotecnicaHero.png";
import saldotecnicaLogo from "@/assets/logos/saldotecnicaLogo.png";

import oxyCuttingSlabImage from "@/assets/images/principles/saldotecnica/oxyCuttingSlabImage.png";
import oxyCuttingBilletImage from "@/assets/images/principles/saldotecnica/oxyCuttingBilletImage.png";
import nozzleImage from "@/assets/images/principles/saldotecnica/nozzleImage.png";
import pressureRegulatorImage from "@/assets/images/principles/saldotecnica/pressureRegulatorImage.png";
import safetyValveImage from "@/assets/images/principles/saldotecnica/safetyValveImage.png";
import cuttingTorchImage from "@/assets/images/principles/saldotecnica/cuttingTorchImage.png";

export const saldotecnica: Solution = {
  id: "saldotecnica",

  principal: "SALDOTECNICA",

  title: " Steel Processing ",

  description:
    "Advanced coil joining, oxy-cutting and industrial steel processing solutions engineered to improve productivity, precision and operational reliability across modern steel plants.",

  tags: [
    "Steel Processing",
    "Oxy Cutting",
    "Automation",
  ],

  image: oxyCuttingSlabImage,
  logo: saldotecnicaLogo,
  heroImage: saldotecnicaHero,
  slug: "saldotecnica",

  about: {
    title: "Advanced Steel Processing Solutions with Saldotecnica",

    description:
      "Through its partnership with Saldotecnica, a European specialist in steel surface treatment, coil joining and industrial welding technologies, Maco delivers advanced steel processing solutions for modern manufacturing plants across India. Designed for demanding industrial environments, these systems improve productivity, process consistency and operational reliability while supporting continuous production lines. From advanced oxy-cutting systems and industrial welding technologies to precision gas control components, Saldotecnica solutions help steel producers achieve higher efficiency, reduced downtime and consistently superior product quality.",

    highlights: [
      "Advanced coil joining & industrial welding technologies",
      "Precision oxy-cutting systems for slabs & billets",
      "Reliable gas control & cutting accessories",
      "Improves productivity, safety & process consistency",
      "European engineering with Maco's nationwide support",
    ],
  },

products: [
  {
    id: "oxy-cutting-machine-slab",

    title: "Oxy-Cutting Machine for Slab",

    image: oxyCuttingSlabImage,

    description:
      "Heavy-duty oxy-cutting machine engineered for accurate slab cutting in steel plants, delivering high productivity, consistent cut quality and reliable operation under demanding production conditions.",

    tags: [
      "Slab",
      "Oxy Cutting",
      "Steel Plant",
    ],

    features: [
      "Heavy-duty industrial steel construction",
      "High-precision slab cutting",
      "Multiple cutting carriage configuration",
      "PLC-based automation system",
      "Continuous-duty operation",
    ],

    applications: [
      "Integrated Steel Plants",
      "Slab Casting Lines",
      "Rolling Mills",
      "Steel Processing Plants",
    ],
  },

  {
    id: "oxy-cutting-machine-billet",

    title: "Oxy-Cutting Machine for Billet",

    image: oxyCuttingBilletImage,

    description:
      "Automated billet oxy-cutting system designed to provide fast, repeatable and accurate billet cutting while maximizing production efficiency and minimizing downtime.",

    tags: [
      "Billet",
      "Automation",
      "Steel",
    ],

    features: [
      "Accurate billet cutting",
      "Servo-controlled positioning",
      "PLC automation",
      "High production throughput",
      "Low maintenance operation",
    ],

    applications: [
      "Billet Casting Lines",
      "Steel Plants",
      "Rolling Mills",
      "Continuous Casting Facilities",
    ],
  },

  {
    id: "cutting-nozzle",

    title: "Cutting Nozzle",

    image: nozzleImage,

    description:
      "Industrial cutting nozzles engineered for stable flame characteristics, excellent cutting precision and extended operating life in demanding oxy-fuel cutting applications.",

    tags: [
      "Consumables",
      "Nozzle",
      "Oxy Fuel",
    ],

    features: [
      "Optimized gas flow design",
      "Superior cutting accuracy",
      "Reduced gas consumption",
      "Long service life",
      "Consistent cutting performance",
    ],

    applications: [
      "Oxy Cutting Machines",
      "Steel Plants",
      "Billet Cutting",
      "Slab Cutting",
    ],
  },

  {
    id: "pressure-regulator",

    title: "Pressure Regulator",

    image: pressureRegulatorImage,

    description:
      "Industrial-grade gas pressure regulators designed to maintain stable pressure for safe, efficient and consistent oxy-fuel cutting operations.",

    tags: [
      "Gas Control",
      "Pressure",
      "Safety",
    ],

    features: [
      "Accurate pressure regulation",
      "Stable gas delivery",
      "Heavy-duty industrial construction",
      "Reliable long-term performance",
      "Easy installation & maintenance",
    ],

    applications: [
      "Steel Plants",
      "Gas Distribution Systems",
      "Oxy Cutting Stations",
      "Industrial Processing Lines",
    ],
  },

  {
    id: "safety-valve",

    title: "Safety Valve",

    image: safetyValveImage,

    description:
      "Industrial safety valves designed to prevent flashback and reverse gas flow, ensuring safe and reliable operation of oxy-fuel cutting systems.",

    tags: [
      "Safety",
      "Valve",
      "Gas System",
    ],

    features: [
      "Flashback arrestor protection",
      "Prevents reverse gas flow",
      "High operational reliability",
      "Compact industrial design",
      "Extended service life",
    ],

    applications: [
      "Oxy Fuel Systems",
      "Industrial Gas Lines",
      "Steel Plants",
      "Cutting Equipment",
    ],
  },

  {
    id: "cutting-torch",

    title: "Cutting Torch",

    image: cuttingTorchImage,

    description:
      "Heavy-duty industrial cutting torch providing stable flame control, clean cutting performance and reliable operation for continuous steel manufacturing applications.",

    tags: [
      "Torch",
      "Industrial",
      "Oxy Cutting",
    ],

    features: [
      "Stable flame characteristics",
      "High cutting precision",
      "Heavy-duty construction",
      "Ergonomic industrial design",
      "Long operational life",
    ],

    applications: [
      "Steel Plants",
      "Slab Cutting",
      "Billet Cutting",
      "Industrial Oxy-Fuel Cutting",
    ],
  },
],
};