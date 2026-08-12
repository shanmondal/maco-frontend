import { Solution } from "@/shared/types/sbu";

// Principal assets
import jmgHero from "@/assets/images/principles/jmg/jmgHero.png";
import jmgLogo from "@/assets/logos/jmgLogo.png";

// Product images
import radioRemoteCraneImage from "@/assets/images/principles/jmg/radioRemoteCraneImage.png";
import greenLifterImage from "@/assets/images/principles/jmg/greenLifterImage.png";
import industrialMobileCraneImage from "@/assets/images/principles/jmg/industrialMobileCraneImage.png";
import cabinCruiserCraneImage from "@/assets/images/principles/jmg/cabinCruiserCraneImage.png";

export const jmg: Solution = {
  id: "jmg",

  principal: "JMG",

  title: "Electric Pick & Carry Cranes for Industrial Material Handling",

  description:
    "Electrically powered, self-propelled pick-and-carry cranes designed for demanding industrial material handling applications, offering compact operation, precise control and zero-emission performance.",

  tags: [
    "Pick & Carry Cranes",
    "Electric Cranes",
    "Material Handling",
  ],

  image: radioRemoteCraneImage,
  logo: jmgLogo,
  heroImage: jmgHero,
  slug: "jmg",

  about: {
    title: "Electric Pick & Carry Cranes for Modern Industrial Applications",

    description:
      "JMG Cranes specializes in electrically powered, self-propelled industrial pick-and-carry cranes designed for efficient and reliable material handling. With lifting capacities ranging from 2 to 60 tons, JMG cranes are suited for a wide variety of industries including power generation and distribution, construction, water and sewage treatment, refineries, precast concrete, glass and steel manufacturing. Their electric operation provides a cleaner and quieter alternative to conventional cranes, making them suitable for both indoor and outdoor applications.",

    highlights: [
      "Electrically powered and self-propelled crane solutions",
      "Lifting capacities ranging from 2 to 60 tons",
      "Suitable for indoor and outdoor applications",
      "Zero fossil-fuel operation",
      "Designed for industrial material handling",
      "Supported by Maco for supply, maintenance and servicing",
    ],
  },

  products: [
    {
      id: "radio-remote-controlled-cranes",

      title: "Radio Remote Controlled Cranes",

      image: radioRemoteCraneImage,

      description:
        "JMG radio remote controlled cranes provide high-performance electric crane operation with improved operator visibility and convenient remote control. The system allows simultaneous driving, steering and boom operation while providing easy access to crane components for operation and service.",

      tags: [
        "Radio Remote",
        "Electric Crane",
        "Pick & Carry",
      ],

      features: [
        "Electric motor: 3.5 kW, 48 V AC",
        "48 V 560 Ah battery",
        "Battery and electrolyte level indicator on dashboard",
        "Full charge provides approximately 8 working hours",
        "Automatic braking system on all wheels",
        "Radio remote control for driving, steering and boom operation",
        "High-quality welded steel frame with built-in counterweight",
        "Four hydraulically telescoping boom elements",
        "Electronic Load Moment Indicator",
        "Electric hydraulic pump system",
      ],
    },

    {
      id: "green-lifter",

      title: "Green Lifter",

      image: greenLifterImage,

      description:
        "JMG Greenlifter WSC1000 is a compact and powerful hand-pushed lifting machine designed for efficient material handling. It uses an electric power supply and remote-controlled electrohydraulic boom movements.",

      tags: [
        "Green Lifter",
        "Electric",
        "Compact",
      ],

      features: [
        "Hand-pushed traction",
        "Electrohydraulic boom movement",
        "Remote control via cable",
        "220 V single-phase power supply",
        "Four Vulkolan wheels",
        "Two stabilizer wheels",
        "Two counterweight wheels",
        "Maximum lifting capacity of 2,000 lb",
        "Dead weight with counterweights approximately 2,500 lb",
        "Boom angle up to 50° topside",
        "Boom angle down to -40°",
      ],
    },

    {
      id: "industrial-mobile-crane",

      title: "Industrial Mobile Crane",

      image: industrialMobileCraneImage,

      description:
        "JMG industrial mobile cranes feature strong box-type frames, torsion-resistant construction and a hydraulically telescopic boom system. Designed for demanding industrial lifting applications, the crane combines compact mobility with precise remote-controlled operation.",

      tags: [
        "Mobile Crane",
        "Industrial",
        "Remote Controlled",
      ],

      features: [
        "Radio remote controlled electric operation",
        "2.6 kW, 24 V AC motor",
        "24 V 420 Ah battery",
        "Battery indicator on dashboard",
        "Automatic braking system on all wheels",
        "Radio remote control for driving, steering and boom operation",
        "High-strength welded steel frame",
        "Built-in counterweight",
        "Hydraulically telescopic boom",
        "180-degree steering system",
        "Electronic Load Moment Indicator",
        "Up to 8 hours of work-time",
      ],
    },

    {
      id: "cabin-cruiser-crane",

      title: "Cabin Cruiser Crane",

      image: cabinCruiserCraneImage,

      description:
        "JMG Cabin Cruiser cranes are powerful and compact electric cranes designed for efficient material handling. All crane movements are remotely controlled, allowing the operator to move the crane while maintaining visibility of the available working space. Its electric motor enables quiet and emission-free operation in indoor environments.",

      tags: [
        "Cabin Crane",
        "Electric",
        "Compact",
      ],

      features: [
        "Maximum capacity: 13,200 lb",
        "Dimensions: 10'6\" x 5'5\" x 6'1\"",
        "Front-wheel drive",
        "Two 7.5 kW, 72 V AC electric motors",
        "72 V - 575 Ah battery",
        "Approximately 8 working hours",
        "Rear steering angle of ±90°",
        "Electronic safe load indicator and tilting moment limiter",
        "Hydraulically controlled service brake",
        "Hydraulic parking brake system",
        "Preformed and welded quality steel construction",
        "Motor-driven hydraulic pump",
      ],
    },
  ],
};