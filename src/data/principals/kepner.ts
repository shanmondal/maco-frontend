//kepner
import kepnerImg  from "@/assets/images/principles/kepner/kepnerImage.png"
import kepnerHero  from "@/assets/images/principles/kepner/kepnerHero.png"
import kepnerLogo  from "@/assets/logos/kepnerLogo.png"
import { Solution } from "@/shared/types/sbu"


export const kepner:Solution = {
  id: "kepner-flow-control-valves",

  principal: "KEPNER",

  title: "Flow Control Valves",

  slug: "kepner-flow-control-valves",

  description:
    "High-performance flow control valves engineered for precise fluid regulation and dependable zero-leakage operation across demanding railway and industrial applications.",

  tags: [
    "Railways",
    "Flow Control",
    "Industrial Valves",
  ],

  image: kepnerImg,

  logo: kepnerLogo,

  heroImage: kepnerHero,

  about: {
    title: "Precision Flow Control Solutions Since 1948",

    description:
      "Since 1948, Kepner Products Company has been a pioneer in the design and manufacture of premium flow control valves featuring its patented Flexible Seal Seat™ technology. Renowned for dependable bubble-tight sealing and exceptional durability, Kepner valves are widely used in railway, power generation, transportation, medical equipment, chemical processing and other critical industries. Maco supplies Kepner flow control valves to Indian Railways with complete technical support and reliable product availability.",

    highlights: [
      "Engineering excellence since 1948",
      "Patented Flexible Seal Seat™ technology",
      "Bubble-tight zero leakage performance",
      "Trusted by Indian Railways and global industries",
    ],
  },

  products: [
    {
      id: "flow-control-valves",

      title: "Flow Control Valves",

      image: kepnerImg,

      description:
        "Precision-engineered flow control valves designed for reliable regulation of fluid flow with zero-leakage performance. Ideal for railway, industrial and hydraulic systems requiring dependable control and long service life.",

      tags: [
        "Flow Control",
        "Railways",
        "Hydraulics",
      ],

      features: [
        "Bubble-tight zero leakage sealing",
        "Suitable for check, relief and shuttle valve applications",
        "Pilot-operated check valve functionality",
        "Reliable operation across a wide variety of fluids",
        "Durable construction for demanding industrial environments",
      ],
    },
  ],
}