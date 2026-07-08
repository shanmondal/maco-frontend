import { StaticImageData } from "next/image";

import hero1 from "@/assets/images/sbu/steel/hero-1.png";
import hero2 from "@/assets/images/sbu/steel/hero-2.png";
import hero3 from "@/assets/images/sbu/steel/hero-3.png";
import hero4 from "@/assets/images/sbu/steel/hero-4.png";

export type SteelHeroSlide = {
  id: number;
  image: StaticImageData;

  title: string;
  subtitle: string;
  description: string;

  cardTitle: string;
  cardDescription: string;

  solutions: string[];

  cta: string;
};

export const steelHeroSlides: SteelHeroSlide[] = [
  {
    id: 1,
    image: hero1,

    title: "STEEL SBU",

    subtitle:
      "Engineering Solutions Across the Entire Steel Value Chain",

    description:
      "Advanced technology, global partnerships and reliable engineering support for modern steel manufacturing plants.",

    cardTitle: "Steel Melting Shop (SMS)",

    cardDescription:
      "Reliable equipment and engineering solutions for safe and efficient steelmaking operations.",

    solutions: [
      "Rotary Unions",
      "Ladle Furnaces & EAF",
      "Gearboxes",
      "Barrel Couplings",
    ],

    cta: "Explore Solutions",
  },

  {
    id: 2,
    image: hero2,

    title: "HOT & COLD ROLLING",

    subtitle:
      "Reliable Equipment For Rolling Mill Operations",

    description:
      "Delivering precision products for rolling mills with higher productivity, reliability and reduced maintenance.",

    cardTitle: "Rolling Mills",

    cardDescription:
      "High-performance products engineered for hot strip, cold rolling and finishing lines.",

    solutions: [
      "Cardan Shafts",
      "Industrial Couplings",
      "Hydraulic Buffers",
      "Rotary Unions",
    ],

    cta: "Explore Solutions",
  },

  {
    id: 3,
    image: hero3,

    title: "CONTINUOUS CASTING",

    subtitle:
      "Optimized Solutions For Continuous Casting Lines",

    description:
      "Premium engineering products that improve productivity, reliability and equipment life across continuous casting plants.",

    cardTitle: "Continuous Casting",

    cardDescription:
      "Supporting modern casting operations with reliable rotating equipment and motion systems.",

    solutions: [
      "Rotary Unions",
      "Couplings",
      "Cardan Shafts",
      "Hydraulic Systems",
    ],

    cta: "Explore Solutions",
  },

  {
    id: 4,
    image: hero4,

    title: "CRANES & MATERIAL HANDLING",

    subtitle:
      "Heavy Duty Engineering Solutions For Steel Plants",

    description:
      "Providing dependable products for crane drives, material handling systems and auxiliary equipment across steel facilities.",

    cardTitle: "Material Handling",

    cardDescription:
      "Reliable power transmission and motion control solutions for demanding steel applications.",

    solutions: [
      "Industrial Brakes",
      "Couplings",
      "Buffers",
      "Cardan Shafts",
    ],

    cta: "Explore Solutions",
  },
];