// ikeuchi.ts

import { Solution } from "@/shared/types/sbu";

// Logo
import ikeuchiLogo from "@/assets/logos/ikeuchi-logo.jpg";

// Hero
import ikeuchiHero from "@/assets/images/principles/ikeuchi/ikeuchiHero.png";

// Product Images
import automotiveSprayNozzleImage from "@/assets/images/principles/ikeuchi/automotiveSprayNozzlesImage.png";
import pulpPaperSprayNozzleImage from "@/assets/images/principles/ikeuchi/pulpPaperSprayNozzlesImage.png";
import steelSprayNozzleImage from "@/assets/images/principles/ikeuchi/steelSprayNozzlesImage.png";

export const ikeuchi: Solution = {
  id: "ikeuchi",

  principal: "IKEUCHI",

  title: " Spray Nozzles & Humidification ",

  description:
    "Advanced industrial spray nozzle and humidification solutions engineered for precision cooling, cleaning, atomization and process control across automotive, pulp & paper and steel industries.",

  tags: [
    "Industrial Spray Nozzles",
    "Cooling",
    "Humidification",
    "Process Control",
  ],

  image: steelSprayNozzleImage,
  logo: ikeuchiLogo,
  heroImage: ikeuchiHero,

  slug: "ikeuchi",

  about: {
    title: "Advanced Spray Technology for Demanding Industrial Applications",

    description:
      "IKEUCHI is a global specialist in precision spray nozzles, humidification systems and industrial spraying technologies. Its solutions are designed to deliver accurate spray patterns, reliable flow control and consistent process performance across demanding industrial applications. Through its partnership with IKEUCHI, Maco provides advanced spray nozzle and humidification solutions to customers across India, supported by technical expertise and reliable local service.",

    highlights: [
      "Precision-engineered industrial spray nozzles",
      "Solutions for automotive, pulp & paper and steel industries",
      "Advanced cooling, humidification and cleaning applications",
      "Reliable spray performance and process control",
    ],
  },

  products: [
    {
      id: "ikeuchi-automotive-spray-nozzles",

      title: "Automotive Industry Spray Nozzles",

      image: automotiveSprayNozzleImage,

      description:
        "High-precision spray nozzles and nozzle systems designed for automotive manufacturing processes where controlled spraying, cooling, cleaning and fluid application are essential for consistent production quality.",

      tags: [
        "Automotive",
        "Spray Nozzles",
        "Process Control",
      ],

      features: [
        "Precision spray performance",
        "Suitable for automated production processes",
        "Consistent spray distribution",
        "Improved process efficiency",
        "Designed for industrial automotive applications",
      ],
    },

    {
      id: "ikeuchi-pulp-paper-spray-nozzles",

      title: "Pulp & Paper Industry Spray Nozzles",

      image: pulpPaperSprayNozzleImage,

      description:
        "High-precision spray nozzles developed for pulp and paper manufacturing processes, supporting controlled spraying and fluid application while helping improve productivity, product quality and operational efficiency.",

      tags: [
        "Pulp & Paper",
        "Spray Technology",
        "Process Efficiency",
      ],

      features: [
        "High-precision spray technology",
        "Improved productivity",
        "Consistent spray distribution",
        "Efficient fluid application",
        "Reduced maintenance requirements",
      ],
    },

    {
      id: "ikeuchi-steel-spray-nozzles",

      title: "Steel Industry Spray Nozzles",

      image: steelSprayNozzleImage,

      description:
        "Precision hydraulic spray nozzles engineered for steelmaking and steel processing applications, providing controlled cooling and spray performance for demanding production environments.",

      tags: [
        "Steel Industry",
        "Cooling",
        "Spray Nozzles",
      ],

      features: [
        "Precision-controlled spray angles",
        "Consistent spray capacity",
        "Designed for steel cooling applications",
        "Suitable for demanding steel plant environments",
        "Available for different spray patterns and requirements",
      ],
    },
  ],
};