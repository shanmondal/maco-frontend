// vacuworx.ts

import { Solution } from "@/shared/types/sbu";

// Logo
import vacuworxLogo from "@/assets/logos/vacuworxLogo.png";

// Hero
import vacuworxHero from "@/assets/images/principles/vacuworx/vacuworxHero.png";

// Product Images
import psPhdImage from "@/assets/images/principles/vacuworx/psPhdImage.png";
import slSeriesImage from "@/assets/images/principles/vacuworx/slSeriesImage.png";
import cmSeriesImage from "@/assets/images/principles/vacuworx/cmSeriesImage.png";
import amcSeriesImage from "@/assets/images/principles/vacuworx/amcSeriesImage.png";
import mcSeriesImage from "@/assets/images/principles/vacuworx/mcSeriesImage.png";
import rcSeriesImage from "@/assets/images/principles/vacuworx/rcSeriesImage.png";
import specialtyLiftersImage from "@/assets/images/principles/vacuworx/specialtyLiftersImage.png";

export const vacuworx: Solution = {
  id: "vacuworx",

  principal: "VACUWORX",

  title: "Heavy-Duty Vacuum Lifting ",

  description:
    "Advanced vacuum lifting systems engineered for safe, efficient and reliable handling of concrete, steel, pipe and other heavy materials across construction, infrastructure and industrial applications.",

  tags: [
    "Vacuum Lifting",
    "Material Handling",
    "Heavy Duty",
  ],

  image: slSeriesImage,
  logo: vacuworxLogo,
  heroImage: vacuworxHero,

  slug: "vacuworx",

  about: {
    title: "Advanced Vacuum Lifting Systems for Heavy Material Handling",

    description:
      "Vacuworx develops specialized vacuum lifting systems designed to improve the safety, efficiency and productivity of heavy material handling operations. Its equipment can be mounted on excavators, skid steers and other host machines to lift and position concrete slabs, steel plates, pipes and other demanding materials without relying on conventional slings, chains or mechanical gripping systems.",

    highlights: [
      "Heavy-duty vacuum lifting technology",
      "Solutions for construction and infrastructure projects",
      "Designed for concrete, steel, pipe and other materials",
      "Excavator and skid-steer compatible systems",
      "Improved safety and material handling efficiency",
    ],
  },

  products: [
    {
  id: "ps-phd-series",

  title: "PS/PHD Series: Portable Vacuum Lifting ",

  image: psPhdImage,

  description:
    "The PS/PHD Series is a portable vacuum lifting system designed for both interior and exterior applications. Battery-powered solutions provide efficient lifting performance, with the PS 1 offering a lifting capacity of up to 1,700 lb (0.8 tonne) and the PHD featuring a twin-pump design, remote control and a 2,500 lb (1.13 tonne) lifting capacity.",

  tags: [
    "Vacuum Lifting",
    "Portable",
    "Battery Powered",
  ],

  features: [
    "Battery-powered operation",
    "PS 1 lifting capacity up to 1,700 lb (0.8 tonne)",
    "PHD lifting capacity up to 2,500 lb (1.13 tonne)",
    "Twin-pump design on PHD model",
    "Remote control operation",
    "Suitable for interior and exterior applications",
    "Designed for concrete, marble, granite, metal, steel, iron and thick plastics",
  ],
},
    {
      id: "sl-series",

      title: "SL Series: Subcompact Vacuum Lifting ",

      image: slSeriesImage,

      description:
        "A subcompact vacuum lifting system combining lightweight construction with exceptional versatility. The SL Series uses a hydraulic system and modular pads to provide efficient lifting for floor, sidewalk, driveway, road and landscaping applications.",

      tags: [
        "SL Series",
        "Vacuum Lifting",
        "Compact",
      ],

      features: [
        "All-aluminum construction for durability and manoeuvrability",
        "Quick-connect hydraulic hoses for rapid attachment switching",
        "Lightweight and compact design",
        "Suitable for floor, sidewalk, driveway and road projects",
        "Ideal for landscaping applications",
      ],
    },

    {
      id: "cm-series",

      title: "CM Series: Compact Modular Vacuum Lifting ",

      image: cmSeriesImage,

      description:
        "The CM Series is a compact modular vacuum lifting solution designed for skid-steer attachments and diverse material handling applications. With rugged all-steel construction, the system can handle materials weighing up to 6,600 lb (3 tonnes).",

      tags: [
        "CM Series",
        "Vacuum Lifting",
        "Modular",
      ],

      features: [
        "All-steel construction",
        "Handles materials up to 6,600 lb (3 tonnes)",
        "Single or double pad configurations",
        "Adaptable to multiple applications and host machines",
        "Hydraulic pump powered by auxiliary hydraulics",
      ],
    },

    {
      id: "amc-series",

      title: "AMC Series: Ultimate Material Handling Power",

      image: amcSeriesImage,

      description:
        "The AMC Series provides heavy-duty vacuum lifting performance with lifting capacity up to 13,200 lb (6 tonnes). Designed for steel, poly or concrete pipes, flat plates and concrete slabs, these self-contained hydraulic systems are suited to demanding large-scale material handling applications.",

      tags: [
        "AMC Series",
        "Heavy Duty",
        "Material Handling",
      ],

      features: [
        "Lifting capacity up to 13,200 lb (6 tonnes)",
        "Lightweight self-contained hydraulic design",
        "Eliminates costly cribbing or spacers",
        "Suitable for pipes, flat plates and concrete slabs",
        "Designed for large-scale projects",
      ],
    },

    {
      id: "mc-series",

      title: "MC Series: Compact Excellence",

      image: mcSeriesImage,

      description:
        "The MC Series delivers compact vacuum lifting performance for utility and in-plant material handling applications. The series offers lifting capacities from 6,600 to 11,000 lb (3–5 tonnes) and is designed for precise and efficient material placement.",

      tags: [
        "MC Series",
        "Compact",
        "Material Handling",
      ],

      features: [
        "Lifting capacity from 6,600 to 11,000 lb (3–5 tonnes)",
        "360° rotation for precise material placement",
        "Suitable for smaller material sizes",
        "Designed for utility and in-plant applications",
        "Protects delicate materials and bonded coatings",
      ],
    },

    {
      id: "rc-series",

      title: "RC Series: Heavy-Duty Performance",

      image: rcSeriesImage,

      description:
        "The RC Series is designed for heavyweight lifting demands, with lifting capacities ranging from 22,000 to 55,000 lb (10–25 tonnes). These self-contained, diesel-powered vacuum lifters provide robust performance for large-diameter energy projects and industrial material handling.",

      tags: [
        "RC Series",
        "Heavy Duty",
        "Industrial Lifting",
      ],

      features: [
        "Lifting capacity from 22,000 to 55,000 lb (10–25 tonnes)",
        "Wireless remote operation",
        "Self-contained diesel-powered system",
        "Designed to preserve delicate materials and coatings",
        "Swift setup and operation",
      ],
    },

    {
      id: "specialty-lifters",

      title: "Specialty Lifters: Tailored Solutions for Unique Challenges",

      image: specialtyLiftersImage,

      description:
        "Custom vacuum lifting systems designed to handle unique material handling challenges where standard solutions are not suitable. Specialty Lifters provide tailored lifting solutions for demanding applications involving concrete slabs, galvanized steel utility distribution poles and other unconventional materials.",

      tags: [
        "Specialty Lifters",
        "Custom Solutions",
        "Vacuum Lifting",
      ],

      features: [
        "Custom-engineered vacuum lifting solutions",
        "Designed for unique material handling challenges",
        "Suitable for concrete slabs",
        "Suitable for galvanized steel utility distribution poles",
        "Adaptable to specialized lifting requirements",
      ],
    },
  ],
};