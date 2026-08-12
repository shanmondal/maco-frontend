//minearc
import minearcLogo from '@/assets/logos/minearcLogo.png';
import minearcHero from '@/assets/images/principles/minearc/mineArcHero.jpeg';
import coalSafeImage from '@/assets/images/principles/minearc/coalSafeImage.png';
import mineSafeImage from '@/assets/images/principles/minearc/mineSafeImage.png';
import rockBoltCutterImage from '@/assets/images/principles/minearc/rockBoltCutterImage.png';
import enviroLavImage from '@/assets/images/principles/minearc/enviroLavImage.png';
import siriusLampImage from '@/assets/images/principles/minearc/siriusLampImage.png';
import stenchGasImage from '@/assets/images/principles/minearc/stenchGasImage.png';
import { Solution } from '@/shared/types/sbu';


export const minearc:Solution = 
  {
  id: "minearc",
  principal: "MINEARC SYSTEMS",
  title: " Mine Safety Solutions",
  description:
    "Industry-leading refuge chambers, emergency safety systems and underground survival solutions designed to protect miners in hazardous environments.",

  tags: [
    "Mine Safety",
    "Refuge Chambers",
    "Emergency Response",
  ],

  image: coalSafeImage,
  logo: minearcLogo,
  heroImage: minearcHero,
  slug: "minearc",

  about: {
    title: "Global Leader in Underground Mine Refuge & Emergency Safety",

    description:
      "MineARC Systems is a global leader in emergency refuge chambers and underground mine safety solutions, serving mining, tunnelling, chemical processing and disaster relief industries in more than 40 countries. Designed to meet the highest international safety standards, MineARC refuge chambers provide a secure safe haven for personnel during underground emergencies. As an authorized MineARC partner, Maco delivers advanced refuge chamber technology and safety equipment backed by expert technical support across India.",

    highlights: [
      "Trusted in more than 40 countries",
      "Global leader in refuge chamber technology",
      "Designed for underground mining emergencies",
      "Complies with international safety standards",
    ],
  },

  products: [
    {
      id: "coalsafe",
      title: "CoalSAFE Refuge Chamber",
      image: coalSafeImage,
      description:
        "Underground refuge chamber engineered to provide a safe and self-sustained emergency shelter for coal mining operations.",

      tags: [
        "Refuge Chamber",
        "Coal Mining",
        "Safety",
      ],

      features: [
        "Emergency life support system",
        "Fresh air management",
        "Fire-resistant construction",
        "Long-duration occupancy",
        "International safety compliant",
      ],
    },

    {
      id: "minesafe",
      title: "MineSAFE Refuge Chamber",
      image: mineSafeImage,
      description:
        "Heavy-duty underground refuge chamber providing emergency protection and life support for hard rock mining operations.",

      tags: [
        "Refuge Chamber",
        "Hard Rock",
        "Safety",
      ],

      features: [
        "Self-contained life support",
        "High-strength construction",
        "Rapid deployment",
        "Advanced monitoring system",
        "Internationally certified",
      ],
    },

    {
      id: "rock-bolt-cutter",
      title: "Rock Bolt Cutter",
      image: rockBoltCutterImage,
      description:
        "Hydraulic rock bolt cutting tool designed for safe and efficient underground mine maintenance.",

      tags: [
        "Maintenance",
        "Hydraulic",
        "Mining",
      ],

      features: [
        "Fast bolt cutting",
        "Compact design",
        "High cutting force",
        "Improved operator safety",
        "Low maintenance",
      ],
    },

    {
      id: "envirolav",
      title: "EnviroLAV Toilets",
      image: enviroLavImage,
      description:
        "Waterless sanitation solution specifically designed for underground refuge chambers and remote mining locations.",

      tags: [
        "Sanitation",
        "Refuge Chamber",
        "Mining",
      ],

      features: [
        "Waterless operation",
        "Odor control",
        "Easy maintenance",
        "Compact footprint",
        "Designed for refuge chambers",
      ],
    },

    {
      id: "sirius-cap-lamp",
      title: "SiriUS Cap Lamp",
      image: siriusLampImage,
      description:
        "Intelligent LED mining cap lamp providing high-performance illumination and enhanced worker safety underground.",

      tags: [
        "Lighting",
        "Safety",
        "Mining",
      ],

      features: [
        "High-brightness LED",
        "Lightweight design",
        "Long battery life",
        "Rugged mining construction",
        "Reliable underground performance",
      ],
    },

    {
      id: "stench-gas-system",
      title: "Stench Gas System",
      image: stenchGasImage,
      description:
        "Emergency warning system designed to rapidly alert underground personnel during hazardous incidents using odorized gas.",

      tags: [
        "Emergency",
        "Gas Safety",
        "Mining",
      ],

      features: [
        "Rapid emergency warning",
        "Reliable gas distribution",
        "Simple operation",
        "Underground ready",
        "Improves emergency response",
      ],
    },
  ],
}