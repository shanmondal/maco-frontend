// formosa
import { Solution } from "@/shared/types/sbu";

import formosaHero from "@/assets/images/principles/formosa/formosaHero.png";
import formosaLogo from "@/assets/logos/formosaLogo.png";

import plateMillCropShearImage from "@/assets/images/principles/formosa/plateMillCropShearImage.jpg";
import aodConverterGearReducerImage from "@/assets/images/principles/formosa/aodConverterGearReducerImage.jpg";
import hotStripMillMainGearReducerImage from "@/assets/images/principles/formosa/hotStripMillMainGearReducerImage.jpg";
import hotStripMillPinionStandImage from "@/assets/images/principles/formosa/hotStripMillPinionStandImage.jpg";
import barRodBilletMillHTypeGearboxImage from "@/assets/images/principles/formosa/barRodBilletMillHTypeGearboxImage.jpg";
import barRodBilletMillVTypeGearboxImage from "@/assets/images/principles/formosa/barRodBilletMillVTypeGearboxImage.jpg";
import conveyorDriveSystemGearboxImage from "@/assets/images/principles/formosa/conveyorDriveSystemGearboxImage.jpg";

export const formosa: Solution = {
  id: "formosa",

  principal: "FORMOSA",

  title: "Industrial Gearboxes",

  description:
    "High-performance custom industrial gearboxes engineered for steel mills and heavy process industries, delivering exceptional reliability, efficiency and long service life.",

  tags: [
    "Industrial Gearboxes",
    "Steel",
    "Heavy Duty",
  ],

  image: hotStripMillMainGearReducerImage,
  logo: formosaLogo,
  heroImage: formosaHero,
  slug: "formosa",

  about: {
    title: "High Quality Industrial Gearboxes for Demanding Applications",

    description:
      "Established in 1980, FORMOSA is one of the world's leading manufacturers of customized industrial gearboxes, operating under technology licensed from Renk Tacke, Germany. As part of Formosa Heavy Industries Corporation (FHI Group), the company designs and manufactures world-class reducers and increasers for steel, cement, petrochemical, paper, sugar, rubber and plastic industries. Through Maco Corporation, customers across India gain access to Formosa's premium gearbox solutions backed by strong engineering support, nationwide service and a well-established distribution network.",

    highlights: [
      "Established in 1980 with German gearbox technology",
      "Part of Formosa Heavy Industries Corporation (FHI Group)",
      "Custom reducers & increasers for heavy industries",
      "Trusted Maco partner with pan-India engineering support",
    ],
  },

  products: [
    {
      id: "plate-mill-crop-shear",

      title: "Plate Mill Crop Shear",

      image: plateMillCropShearImage,

      description:
        "Heavy-duty industrial gearbox engineered for plate mill crop shear applications, delivering exceptional torque transmission, durability and continuous operation in demanding steel plants.",

      tags: [
        "Plate Mill",
        "Gearbox",
        "Steel",
      ],

      features: [
        "Power Rating: 2 × 650 kW",
        "Overall Size: 18,267 × 9,180 × 9,000 mm",
        "Weight: 470 Tons",
        "High torque transmission for crop shear operations",
        "Designed for continuous heavy-duty steel mill service",
      ],
    },

    {
      id: "aod-converter-gear-reducer",

      title: "AOD Converter Gear Reducer",

      image: aodConverterGearReducerImage,

      description:
        "Custom-engineered gear reducer designed for Argon Oxygen Decarburization (AOD) converter drives, providing reliable torque transfer and stable performance in steelmaking operations.",

      tags: [
        "AOD",
        "Gear Reducer",
        "Steel",
      ],

      features: [
        "Power Rating: 4 × 200 kW",
        "Overall Size: 7,200 × 5,000 × 6,700 mm",
        "Weight: 200 Tons",
        "Engineered for high-load steelmaking applications",
        "Optimized for long service life and reliability",
      ],
    },

    {
      id: "hot-strip-mill-main-gear-reducer",

      title: "Hot Strip Mill Main Gear Reducer",

      image: hotStripMillMainGearReducerImage,

      description:
        "Heavy-duty main gear reducer developed for hot strip mills, delivering high torque capacity, operational stability and maximum reliability under continuous rolling conditions.",

      tags: [
        "Hot Strip Mill",
        "Reducer",
        "Steel",
      ],

      features: [
        "Maximum Power: 10,000 kW",
        "Weight: 86 Tons",
        "Designed for continuous rolling mill operation",
        "High-strength precision gear train",
        "Low maintenance, high reliability design",
      ],
    },

    {
      id: "hot-strip-mill-pinion-stand",

      title: "Hot Strip Mill Pinion Stand",

      image: hotStripMillPinionStandImage,

      description:
        "Precision-engineered pinion stand designed to transmit high rolling forces while maintaining exceptional accuracy and durability in hot strip mill applications.",

      tags: [
        "Pinion Stand",
        "Rolling Mill",
        "Steel",
      ],

      features: [
        "Maximum Power: 10,000 kW",
        "Weight: 66 Tons",
        "Precision-machined gear assemblies",
        "High torque transmission efficiency",
        "Built for severe rolling mill environments",
      ],
    },

    {
      id: "bar-rod-billet-mill-h-type-gearbox",

      title: "Bar Rod Billet Mill H-Type Gearbox",

      image: barRodBilletMillHTypeGearboxImage,

      description:
        "Industrial H-type gearbox designed for bar, rod and billet mills, providing dependable torque transmission, high efficiency and extended operational life.",

      tags: [
        "Bar Mill",
        "Gearbox",
        "Steel",
      ],

      features: [
        "Maximum Torque: 740 kN-m",
        "Weight: 43.5 Tons",
        "Heavy-duty H-type gearbox construction",
        "High efficiency power transmission",
        "Designed for continuous steel mill operation",
      ],
    },

    {
      id: "bar-rod-billet-mill-v-type-gearbox",

      title: "Bar Rod Billet Mill V-Type Gearbox",

      image: barRodBilletMillVTypeGearboxImage,

      description:
        "Robust V-type industrial gearbox engineered for rolling mill applications requiring high torque capacity, reliability and smooth power transmission.",

      tags: [
        "Rolling Mill",
        "Gearbox",
        "Steel",
      ],

      features: [
        "Maximum Torque: 740 kN-m",
        "Weight: 43.5 Tons",
        "Compact V-type gearbox configuration",
        "Designed for heavy rolling mill loads",
        "Reliable long-term industrial performance",
      ],
    },

    {
      id: "conveyor-drive-system-gearbox",

      title: "Conveyor Drive System Gearbox",

      image: conveyorDriveSystemGearboxImage,

      description:
        "Heavy-duty conveyor drive gearbox engineered for continuous bulk material handling applications, ensuring efficient power transmission and dependable operation.",

      tags: [
        "Conveyor",
        "Gearbox",
        "Material Handling",
      ],

      features: [
        "Maximum Power: 560 kW",
        "Maximum Weight: 19 Tons",
        "Optimized for continuous conveyor duty",
        "High efficiency gear design",
        "Reliable operation in demanding industrial environments",
      ],
    },
  ],
};