import { Solution } from "@/shared/types/sbu"
//eaton
import eatonLogo from '@/assets/logos/eatonLogo.png';
import eatonHero from '@/assets/images/principles/eaton/eatonHero.png';
import airflexBrakeImage from '@/assets/images/principles/eaton/airflexBrakeImage.png';





export const eaton: Solution = {
  id: "eaton-airflex",
  principal: "EATON AIRFLEX",
  title: "Industrial Clutches & Braking ",
  description:
    "Heavy-duty clutch and braking solutions engineered for draglines, shovels and other critical mining equipment.",

  tags: ["Mining", "Heavy Duty", "OEM Trusted"],

  image: airflexBrakeImage,
  logo: eatonLogo,
  heroImage: eatonHero,
  slug: "eaton-airflex",

  about: {
    title: "Global Leader in Industrial Clutches & Braking Systems",

    description:
      "Eaton Airflex is a world leader in industrial clutch and braking systems for demanding mining applications. Its solutions are trusted by leading global mining equipment manufacturers including Caterpillar, Bucyrus, Terex, BEML, HEC and Marion. As the authorized Eaton Airflex partner in India, Maco delivers complete clutch and braking solutions backed by technical expertise and nationwide support.",

    highlights: [
      "Trusted by leading global mining OEMs",
      "Heavy-duty clutch & braking solutions",
      "Designed for critical mining applications",
      "Authorized Eaton Airflex partner in India",
    ],
  },

  products: [
    {
      id: "airflex-brakes",
      title: "Airflex Brakes",

      image: airflexBrakeImage,

      description:
        "High-performance industrial braking systems designed for draglines, electric rope shovels and other heavy-duty mining equipment, delivering reliable operation in the most demanding environments.",

      tags: ["Industrial Brakes", "Mining", "Heavy Duty"],

      features: [
        "Stationary friction material for longer service life",
        "No disc adjustment required",
        "Greater running clearance between friction discs and rotors",
        "Balanced ductile iron rotors for smooth operation",
        "Ideal for hoist, drag, crowd, swing and propel applications",
      ],
    },
  ],
}