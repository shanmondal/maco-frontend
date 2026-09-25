import { Solution } from "@/shared/types/sbu";

// NPK Images
import npkHero from "@/assets/images/principles/npk/npkHero.png";
import npkLogo from "@/assets/logos/npkLogo.png";

import fullMatsImage from "@/assets/images/principles/npk/fullMatsImage.png";
import turningMatsImage from "@/assets/images/principles/npk/turningMatsImage.png";
import halfMatsImage from "@/assets/images/principles/npk/halfMatsImage.png";

export const npk: Solution = {
  id: "npk-hdpe-mats",

  principal: "npk",

  title: " Advanced Composite Mat ",

  description:
    "Advanced composite mat systems designed to provide safe, stable and durable temporary access roads and work platforms across demanding industrial and construction environments.",

  tags: [
    "Composite Mats",
    "Ground Protection",
    "Temporary Access",
  ],

  image: fullMatsImage,
  logo: npkLogo,
  heroImage: npkHero,
  slug: "npk-hdpe-mats",

  about: {
    title: "DURA-BASE® Advanced Composite Mat System",

    description:
      "NPK is the manufacturer of DURA-BASE® composite mats and a pioneer in composite matting solutions. DURA-BASE® Heavy Duty Composite Mats provide stable and safe temporary access across difficult terrains and challenging weather conditions. The system is designed for temporary access roads and heavy-duty work platforms, helping protect the ground while supporting demanding project operations.",

    highlights: [
      "Advanced composite matting system",
      "Designed for temporary access roads and work platforms",
      "Suitable for difficult terrain and challenging soil conditions",
      "Field tested in extreme environments",
      "Helps reduce operational downtime",
      "Available with rental and support services",
    ],
  },

  products: [
    {
      id: "full-mats",

      title: "Full Mats",

      image: fullMatsImage,

      description:
        "Regular DURA-BASE® composite mats designed to provide an all-weather surface for heavy equipment and temporary access applications.",

      tags: [
        "Composite Mats",
        "Heavy Duty",
        "Ground Protection",
      ],

      features: [
        "Designed for heavy equipment access",
        "All-weather temporary surface",
        "Suitable for temporary access roads",
        "Provides stable ground protection",
        "Suitable for demanding terrain conditions",
      ],

      applications: [
        "Oil & Gas Exploration",
        "Oil & Gas Pipeline Construction",
        "Power Utilities Projects",
        "Construction Projects",
        "Crane Bases in Heavy Lifting Projects",
        "Temporary Helipads",
      ],
    },

    {
      id: "turning-mats",

      title: "Turning Mats",

      image: turningMatsImage,

      description:
        "DURA-BASE® Turning Mats are designed to provide directional flexibility for heavy vehicles operating on temporary composite mat roads and difficult terrain.",

      tags: [
        "Turning Mats",
        "Composite Mats",
        "Heavy Equipment",
      ],

      features: [
        "Designed for heavy vehicle turning",
        "Provides directional flexibility",
        "Can be laid intermittently along composite mat layouts",
        "Provides approximately 10° change of direction",
        "Suitable for different terrain conditions",
      ],

      applications: [
        "Temporary Access Roads",
        "Heavy Equipment Routes",
        "Construction Projects",
        "Oil & Gas Projects",
        "Power Utility Projects",
      ],
    },

    {
      id: "half-mats",

      title: "Half Mats",

      image: halfMatsImage,

      description:
        "DURA-BASE® Half Mats complement regular composite mats by extending road coverage, increasing flexibility and filling gaps where standard mats cannot fit.",

      tags: [
        "Half Mats",
        "Composite Mats",
        "Ground Protection",
      ],

      features: [
        "Designed to complement regular mats",
        "Extends temporary road coverage",
        "Helps increase load-bearing capacity",
        "Provides flexibility in temporary road layouts",
        "Fills gaps where regular mats do not fit",
      ],

      applications: [
        "Temporary Access Roads",
        "Construction Sites",
        "Heavy Equipment Work Areas",
        "Oil & Gas Projects",
        "Power Utilities Projects",
      ],
    },
  ],
};