//koba
import kobaImg from "@/assets/images/principles/koba/koba-card.png"
import kobaLogo from "@/assets/logos/kobaLogo.png"
import kesImage from "@/assets/images/principles/koba/kesImage.png"
import khgImage from "@/assets/images/principles/koba/khgImage.png"
import khsImage from "@/assets/images/principles/koba/khsImage.png"
import kmaImage from "@/assets/images/principles/koba/kmaImage.png"
import gewesHero from "@/assets/images/principles/gewes/gewesHero.png"
import { Solution } from "@/shared/types/sbu"

export const koba :Solution =  {
  id: "koba-industrial-buffers",

  principal: "KOBA",

  title: "Industrial Hydraulic ",

  slug: "koba-industrial-buffers",

  description:
    "Advanced hydraulic, visco-elastic and industrial shock absorption systems engineered to protect cranes, transfer cars, production equipment and heavy machinery from impact loads while improving operational safety and equipment life.",

  tags: [
    "Hydraulic Buffers",
    "Industrial Safety",
    "Impact Protection",
    "Steel Plants",
  ],

  image: kobaImg,
  logo: kobaLogo,
  heroImage: gewesHero,

  about: {
    title: "Advanced Steel Surface Finishing & Industrial Buffer Solutions",

    description:
      "KOBA is a globally recognized manufacturer of hydraulic buffers, industrial shock absorbers and energy absorption systems designed for demanding industrial environments. Its products help minimize impact forces, protect valuable equipment and improve operational reliability across steel plants, cranes, railways and automated production lines. Through Maco Corporation, KOBA solutions are supported with local engineering expertise, application guidance and dependable after-sales service across India.",

    highlights: [
      "Hydraulic and visco-elastic impact absorption technologies",
      "Designed for steel plants, cranes, transfer cars and heavy industries",
      "Improves equipment life while reducing maintenance downtime",
      "Global engineering supported by Maco's nationwide technical network",
    ],
  },

  products: [
    {
      id: "khg-gas-return-buffer",

      title: "KHG Series Hydraulic Buffer ",

      image: khgImage,

      description:
        "Heavy-duty hydraulic shock absorber utilizing oil and nitrogen gas to deliver high energy absorption for cranes, transfer cars and heavy moving equipment. Designed for demanding industrial environments requiring reliable collision protection.",

      tags: [
        "Hydraulic Buffer",
        "Gas Return",
        "Heavy Duty",
      ],

      features: [
        "Oil & nitrogen gas energy absorption",
        "High impact energy capacity",
        "Self-adjusting hydraulic damping",
        "Hard chrome piston rod for extended service life",
        "Suitable for cranes, transfer cars and steel plants",
      ],
    },

    {
      id: "khs-spring-return-buffer",

      title: "KHS Series Hydraulic Buffer (Spring Return)",

      image: khsImage,

      description:
        "Industrial hydraulic buffer with spring return mechanism designed for repetitive production environments where controlled deceleration and reliable emergency stopping are essential.",

      tags: [
        "Hydraulic Buffer",
        "Spring Return",
        "Industrial Safety",
      ],

      features: [
        "Spring return operation",
        "High durability for repetitive impact cycles",
        "Oil-filled hydraulic damping",
        "Available for standard and low-temperature environments",
        "Ideal for production lines and heavy machinery",
      ],
    },

    {
      id: "kes-visco-elastic-buffer",

      title: "KES Series Visco-Elastic Shock Absorber",

      image: kesImage,

      description:
        "Compact visco-elastic shock absorber designed for precision impact control without external gas or spring mechanisms. Provides stable damping performance across a wide operating temperature range.",

      tags: [
        "Visco Elastic",
        "Shock Absorber",
        "Precision Motion",
      ],

      features: [
        "Maintenance-friendly compact design",
        "Stable damping across wide temperatures",
        "No external gas or spring return mechanism",
        "High corrosion resistance",
        "Suitable for automation, steel and railway applications",
      ],
    },

    {
      id: "kma-adjustable-buffer",

      title: "KMA Series Adjustable Hydraulic Buffer",

      image: kmaImage,

      description:
        "Adjustable hydraulic shock absorber featuring tunable damping characteristics for varying impact velocities. Designed for industrial automation, machine tools and heavy-duty production equipment.",

      tags: [
        "Adjustable Buffer",
        "Hydraulic Shock Absorber",
        "Automation",
      ],

      features: [
        "Adjustable damping characteristics",
        "High energy absorption efficiency",
        "Precision tuning for different impact loads",
        "Extended service life with hardened piston rod",
        "Suitable for automation and industrial machinery",
      ],
    },
  ],
}