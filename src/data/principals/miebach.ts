// miebach
import { Solution } from "@/shared/types/sbu";

import miebachHero from "@/assets/images/principles/miebach/miebachHero.png";
import miebachLogo from "@/assets/logos/miebachLogo.png";

import laserWeldingImage from "@/assets/images/principles/miebach/laserWeldingImage.png";

export const miebach: Solution = {
  id: "miebach",

  principal: "MIEBACH",

  title: "Laser Welding Solutions ",

  description:
    "Advanced laser welding systems engineered for high-speed coil joining, delivering precise welds with minimal thermal impact, no weld over-thickness and maximum production efficiency.",

  tags: [
    "Laser Welding",
    "Steel Processing",
    "Automation",
  ],

  image: laserWeldingImage,
  logo: miebachLogo,
  heroImage: miebachHero,
  slug: "miebach",

  about: {
    title: "Advanced Laser Welding for Modern Steel Processing",

    description:
      "In high-speed steel processing lines, reliable coil joining is essential for maintaining productivity and product quality. Miebach develops advanced laser welding machines that deliver fast, precise and repeatable welds with minimal heat input and no weld over-thickness. Designed for demanding industrial environments, these systems integrate seamlessly into continuous processing lines while reducing downtime and preserving the mechanical properties of the steel. Through its partnership with Miebach, Maco Corporation provides complete application engineering, installation assistance and dependable after-sales support across India.",

    highlights: [
      "High-speed laser coil joining technology",
      "No weld over-thickness for smooth downstream processing",
      "Minimal thermal impact on base material",
      "Complete engineering, installation & service support",
    ],
  },

  products: [
    {
      id: "laser-welding-csl",

      title: "Laser Welding Machine (Type CSL / CSLH)",

      image: laserWeldingImage,

      description:
        "High-performance laser welding system designed for continuous steel processing lines, providing fast, fully rollable coil welds with exceptional accuracy, low cycle time and minimal material distortion.",

      tags: [
        "Laser Welding",
        "Coil Joining",
        "Steel",
      ],

      features: [
        "Strip Thickness: 0.1 mm – 1.5 mm",
        "Strip Width: 600 mm – 1300 mm",
        "High-speed coil joining with minimal downtime",
        "No weld over-thickness for seamless downstream processing",
        "Minimal thermal impact preserving material properties",
        "Consistent, high-quality laser welds",
        "Suitable for low carbon, HSLA, DP, TRIP, HSS, Si-Steel & Stainless Steel",
        "Designed for easy integration into continuous processing lines",
      ],
    },
  ],
};