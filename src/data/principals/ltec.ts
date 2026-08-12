// l-tec
import { Solution } from "@/shared/types/sbu";

import lTecHero from "@/assets/images/principles/ltec/ltecHero.png";
import lTecLogo from "@/assets/logos/ltechLogo.png";

import hotSlabScarfingMachineImage from "@/assets/images/principles/ltec/hotSlabScarfingMachineImage.png";

export const lTec: Solution = {
  id: "l-tec",

  principal: "L-TEC (ESAB GROUP)",

  title: " Oxy-Fuel Cutting ",

  description:
    "High-performance oxy-fuel cutting systems and industrial gas equipment engineered for precision, productivity and safe steel processing across modern manufacturing facilities.",

  tags: [
    "Steel Processing",
    "Oxy-Fuel Cutting",
    "Industrial Gas Systems",
  ],

  image: hotSlabScarfingMachineImage,
  logo: lTecLogo,
  heroImage: lTecHero,
  slug: "l-tec",

  about: {
    title: "Advanced Steel Processing Solutions with L-TEC",

    description:
      "In modern steel manufacturing and metal fabrication, having efficient cutting systems and reliable gas equipment is critical for both productivity and workplace safety. Through its partnership with L-TEC (ESAB Group), Maco delivers advanced oxy-fuel cutting technology and high-performance industrial gas systems designed for demanding steel production environments. Engineered for precision, durability and operational efficiency, these solutions support essential processes across integrated steel plants, rolling mills and heavy engineering industries while helping manufacturers improve productivity, reduce downtime and maintain consistent product quality.",

    highlights: [
      "High-performance oxy-fuel cutting systems",
      "Advanced industrial gas control equipment",
      "Reliable fuel gas systems",
      "Integrated steel cutting solutions",
      "Global technology backed by Maco's nationwide support",
    ],
  },

  products: [
    {
      id: "hot-slab-scarfing-machine",

      title: "Hot Slab Scarfing Machine",

      image: hotSlabScarfingMachineImage,

      description:
        "Heavy-duty four-sided hot slab scarfing machine designed for automatic and efficient surface conditioning of continuously cast steel slabs. The system delivers high throughput, excellent surface quality and reliable operation in demanding steel production environments.",

      tags: [
        "Scarfing",
        "Steel Plant",
        "Surface Conditioning",
      ],

      features: [
        "Four-sided automatic slab scarfing",
        "Suitable for hot, warm and cold slabs",
        "Automatic self-sizing capability",
        "High production throughput",
        "PLC-based industrial automation",
      ],

      applications: [
        "Integrated Steel Plants",
        "Continuous Casting Lines",
        "Slab Surface Conditioning",
        "Rolling Mills",
      ],
    },
  ],
};