
//eaton railway
import eatonRailwayHero from "@/assets/images/principles/eatonRailway/eatonRailwayHero.png"
import eatonRailwayImage from "@/assets/images/principles/eatonRailway/eatonRailwayImage.png"
import acControlContactorImage from "@/assets/images/principles/eatonRailway/eatonRailwayImage.png"
import eatonLogo from "@/assets/logos/eatonLogo.png"
import { Solution } from "@/shared/types/sbu"


export const eatonElectrical: Solution =  {
  id: "eaton-electrical-solutions",
  principal: "EATON",
  title: "Electrical Control Solutions",
  slug: "eaton-electrical-solutions",

  description:
    "Advanced electrical control, power distribution and automation solutions engineered for railway rolling stock, maintenance facilities and critical infrastructure.",

  tags: [
    "Railways",
    "Electrical",
    "Power Management",
  ],

  image: eatonRailwayImage,
  logo: eatonLogo,
  heroImage: eatonRailwayHero,

  about: {
    title: "About Eaton",

    description:
      "Eaton is a global leader in intelligent power management and electrical technologies, delivering energy-efficient solutions for power distribution, control and industrial automation. Through its partnership with Maco, Eaton provides the Indian Railways with high-quality electrical products backed by dependable technical support, service and maintenance, helping improve system reliability, safety and operational efficiency.",

    highlights: [
      "Global leader in power management solutions",
      "Advanced electrical control and distribution products",
      "Trusted partner for Indian Railways",
      "Backed by Maco's service and technical support",
    ],
  },

  products: [
    {
      id: "ac-control-contactors",

      title: "AC Control Contactors",

      image: acControlContactorImage,

      description:
        "Heavy-duty AC control contactors designed for railway auxiliary systems, including air compressors, radiator fans, blower motors and rapid transit applications. Built for reliable operation in demanding railway environments.",

      tags: [
        "Railways",
        "Electrical",
        "Control",
      ],

      features: [
        "Designed for railway auxiliary applications",
        "High vibration and shock resistance",
        "Long electrical and mechanical life",
        "Corrosion-resistant encapsulated coils",
        "Reliable performance in demanding environments",
      ],
    },
  ],
}