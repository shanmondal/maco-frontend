// jaure
import { Solution } from "@/shared/types/sbu";

import jaureHero from "@/assets/images/principles/jaure/jaureHero.png";
import jaureLogo from "@/assets/logos/jaureLogo.png";

import barrelCouplingImage from "@/assets/images/principles/jaure/barrelCouplingImage.png";
import gearSpindleImage from "@/assets/images/principles/jaure/gearSpindleImage.png";
import gearCouplingImage from "@/assets/images/principles/jaure/gearCouplingImage.png";
import flexibleDiscCouplingImage from "@/assets/images/principles/jaure/flexibleDiscCouplingImage.png";

export const jaure: Solution = {
  id: "jaure",

  principal: "JAURE",

  title: "Barrel Couplings",

  description:
    "Heavy-duty industrial couplings and power transmission solutions engineered for steel plants, rolling mills and other demanding industrial applications.",

  tags: [
    "Steel",
    "Power Transmission",
    "Heavy Duty",
  ],

  image: gearCouplingImage,
  logo: jaureLogo,
  heroImage: jaureHero,
  slug: "jaure",

  about: {
    title: "Industrial Power Transmission Solutions for Steel Manufacturing",

    description:
      "JAURE, part of Regal Rexnord, is a globally recognized leader in industrial power transmission and motion control solutions. Through Maco Corporation, customers gain access to premium heavy-duty couplings and drive systems designed specifically for steel manufacturing applications. Built to perform reliably in harsh operating environments, JAURE solutions help improve productivity, minimize maintenance and maximize equipment uptime across rolling mills and other critical steel processing operations.",

    highlights: [
      "Global Regal Rexnord power transmission brand",
      "Designed for demanding steel plant applications",
      "High reliability with reduced maintenance",
      "Improves productivity and minimizes downtime",
    ],
  },

  products: [
    {
      id: "barrel-coupling",

      title: "Barrel Coupling",

      image: barrelCouplingImage,

      description:
        "Heavy-duty barrel coupling designed for crane lifting mechanisms, cable drums, winches and hoisting applications requiring high torque transmission and excellent misalignment capability.",

      tags: [
        "Cranes",
        "Hoisting",
        "Steel",
      ],

      features: [
        "Accommodates high axial and angular misalignment",
        "Higher load capacity than comparable gear couplings",
        "Up to 10% higher permissible torque",
        "Long service life with interchangeable components",
        "Optional electronic wear indicator",
      ],
    },

    {
      id: "gear-spindle",

      title: "Gear Spindle",

      image: gearSpindleImage,

      description:
        "Custom-engineered gear spindle designed for hot rolling mill applications, delivering high torque capacity, reliability and extended service life under severe operating conditions.",

      tags: [
        "Rolling Mill",
        "Gear Spindle",
        "Steel",
      ],

      features: [
        "Optimized gear profile for maximum torque transmission",
        "Custom engineered for each rolling mill application",
        "High permissible hub bore",
        "Excellent gear accuracy and manufacturing quality",
        "Designed for long service life and reliability",
      ],
    },

    {
      id: "gear-coupling",

      title: "Gear Coupling",

      image: gearCouplingImage,

      description:
        "Industrial gear coupling engineered for steel rolling mills, providing exceptional torque transmission, precision manufacturing and reliable performance in demanding applications.",

      tags: [
        "Gear Coupling",
        "Steel",
        "Heavy Duty",
      ],

      features: [
        "Maximum torque transmission capability",
        "High permissible hub bore for flexible sizing",
        "Handles high starting and peak torque loads",
        "Excellent gear accuracy with CNC manufacturing",
        "Optional custom-engineered configurations",
      ],
    },

    {
      id: "flexible-disc-coupling",

      title: "Flexible Disc Coupling",

      image: flexibleDiscCouplingImage,

      description:
        "High-performance flexible disc coupling designed for compressors, process equipment and heavy industrial drives requiring precision, reliability and maintenance-free operation.",

      tags: [
        "Disc Coupling",
        "Compressor",
        "Industrial",
      ],

      features: [
        "Excellent dynamic balance",
        "Near zero backlash operation",
        "Maintenance-free stainless steel disc packs",
        "High performance overload protection",
        "Suitable for API 610 / ISO 13709 applications",
      ],
    },
  ],
};