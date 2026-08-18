// TAIM WESER
import taimWeserHero from '@/assets/images/principles/taimweser/taimWeserHero.png';

import dcuCokerCranesImage from '@/assets/images/principles/taimweser/dcuCokerCranesImage.png';
import sulphurRecoveryUnitImage from '@/assets/images/principles/taimweser/sulphurRecoveryUnitImage.png';

import taimWeserLogo from '@/assets/logos/taimWeserLogo.png';
import { Solution } from '@/shared/types/sbu';


export const taimweser:Solution={
  id: "taimweser",
  principal: "TAIM WESER",

  title: "Waste Treatment & Material Handling Solutions",

  description:
    "TAIM WESER specializes in the development and supply of tailor-made solutions for modern industry, providing equipment and technologies for demanding waste treatment and material handling applications.",

  tags: [
    "Waste Treatment",
    "Material Handling",
    "Industrial Solutions",
  ],

  image: dcuCokerCranesImage,
  logo: taimWeserLogo,
  heroImage: taimWeserHero,
  slug: "taimweser",

  about: {
    title: "Tailor-Made Industrial Solutions for Waste Treatment",

    description:
      "TAIM WESER develops and supplies tailor-made solutions for today's industrial challenges and tomorrow's technologies. The company provides integrated systems for handling, lifting and waste treatment, combining equipment and services to support demanding industrial processes.",

    highlights: [
      "Tailor-made industrial solutions",
      "Waste treatment and material handling systems",
      "Integrated equipment and services",
      "Solutions designed for demanding industrial environments",
    ],
  },

  products: [
    {
      id: "taim-weser-dcu-coker-cranes",
      title: "Delayed Coke Unit (DCU) Coker Cranes",

      image: dcuCokerCranesImage,

      description:
        "TAIM WESER has supplied lifting and gantry cranes for more than 30 years for transferring petroleum coke from the discharge pit, where it is produced, to the hopper feeding the belt conveyor circuit. These cranes are designed for highly demanding industrial environments.",

      tags: [
        "Coker Cranes",
        "Petroleum Coke",
        "Material Handling",
      ],

      features: [
        "Designed for highly aggressive environments",
        "Suitable for explosive atmospheres and abrasive dust",
        "Protection against heat, corrosion and dust",
        "Equipment compliant with ATEX requirements",
        "Redundant major components to reduce production stoppage risk",
      ],
    },

    {
      id: "taim-weser-sulphur-recovery-unit",
      title: "Sulphur Recovery Unit (SRU)",

      image: sulphurRecoveryUnitImage,

      description:
        "TAIM WESER provides sulphur handling systems for sulphur recovery units, covering the movement of sulphur from sulphur forming units to sulphur load-out equipment. The solution includes conveying, stockyard, loading and ancillary systems.",

      tags: [
        "Sulphur Handling",
        "Conveying Systems",
        "Waste Treatment",
      ],

      features: [
        "Sulphur conveying systems",
        "Stockyard machinery",
        "Loading systems for trucks, trains and ships",
        "Firefighting systems",
        "Dust control systems",
        "Automation and digitalization",
      ],
    },
  ],
}