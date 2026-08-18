import { Solution } from "@/shared/types/sbu";
// HAWK INDUSTRIES
import hawkLogo from '@/assets/logos/hawkLogo.png';
import hawkHero from '@/assets/images/principles/hawk/hawkHero.png';
import spinmasterImage from '@/assets/images/principles/hawk/Drill-Pipe-Spinners.png';

export const hawk : Solution = {
  id: "hawk-industries",

  principal: "HAWK INDUSTRIES",

  title: "Drill Pipe Spinners",

  description:
    "Innovative drill pipe spinning solutions engineered to improve drilling performance, efficiency and safety.",

  tags: [
    "Oil & Gas",
    "Drilling",
    "Pipe Spinners",
  ],

  image: spinmasterImage,

  logo: hawkLogo,

  heroImage: hawkHero,

  slug: "hawk-industries",

  about: {
    title:
      "HAWK INDUSTRIES DRILL PIPE SPINNERS: FOR BETTER AND ENHANCED PERFORMANCE",

    description:
      "A U.S.-based corporation, Hawk Industries designs, manufactures and markets innovative technologies through a strong network of agents and distributors worldwide. Every product manufactured, till date, is still at work somewhere in the world. The company takes immense pride in the level of reliability, safety and services delivered, as well as the numerous international patents in their name.",

    highlights: [
      "High torque output of up to 2272 ft/lbs",
      "Scissor design with perpendicular pin-mounted cylinders for increased gripping force",
      "Quick pin releases allow easy relocation to a new hole location",
      "External mount bearings with removable caps for easy maintenance",
      "Roller-type chain eliminates slippage, extends life and lowers maintenance costs",
      "Compact design helps reduce crew fatigue",
    ],
  },

  products: [
    {
      id: "spinmaster-drill-pipe-spinners",

      title: "SPINMASTER – Drill Pipe Spinners",

      image: spinmasterImage,

      description:
        "SPINMASTER, one of the fastest, safest, most efficient drill pipe spinners on the market today. Available in pneumatic or hydraulic models in two sizes, the SPINMASTER features our field-proven gripping system, along with a wide range of performance enhancements.",

      tags: [
        "Drill Pipe Spinner",
        "Oil & Gas",
        "Drilling",
      ],

      features: [
        "High torque output of up to 2272 ft/lbs",
        "Scissor design with perpendicular pin-mounted cylinders for increased gripping force",
        "Quick pin releases allow unit to slide easily to new hole location",
        "External mount bearings with removable caps for ease of maintenance",
        "Roller-type chain eliminates slippage, extends life and lowers maintenance costs",
        "Compact design is lighter than comparable tools, helping to reduce crew fatigue",
      ],
    },
  ],
}