//gewes
import gewesHero from "@/assets/images/principles/gewes/gewesHero.png"
import gewesCardanShaftImage from "@/assets/images/principles/gewes/gewes-card.png"
import gewesLogo from "@/assets/logos/gewesLogo.png"
import { Solution } from "@/shared/types/sbu"

export const gewes :Solution =    {
  id: "gewes-cardan-shafts",

  principal: "GEWES",

  title: "Industrial Cardan Shaft ",

  slug: "gewes-cardan-shafts",

  description:
    "German-engineered cardan shaft solutions designed for reliable torque transmission in steel plants, mining equipment and heavy industrial machinery.",

  tags: [
    "Cardan Shafts",
    "Torque Transmission",
    "Steel Industry",
    "Heavy Engineering",
  ],

  image: gewesCardanShaftImage,
  logo: gewesLogo,
  heroImage: gewesHero,

  about: {
    title: "Precision Steel Solutions Backed by German Engineering",

    description:
      "GEWES is a globally recognized manufacturer of precision-engineered cardan shafts and drive solutions for demanding industrial applications. Designed to transmit high torque with exceptional reliability, GEWES products are trusted across steel plants, mining operations and heavy engineering industries. Through its partnership with Maco Corporation, customers in India benefit from premium European engineering backed by strong technical support, application expertise and dependable after-sales service.",

    highlights: [
      "German-engineered cardan shaft technology",
      "High torque transmission with excellent operational reliability",
      "Designed for harsh steel and mining environments",
      "Supported by Maco's nationwide sales and service network",
    ],
  },

  products: [
    {
      id: "cardan-shaft",

      title: "Industrial Cardan Shaft",

      image: gewesCardanShaftImage,

      description:
        "Heavy-duty universal cardan shafts designed for efficient power transmission between remotely positioned drive and driven equipment. Engineered for high torque, long service life and reliable operation in demanding industrial environments.",

      tags: [
        "Cardan Shaft",
        "Power Transmission",
        "Universal Joint",
      ],

      features: [
        "High torque transmission capacity",
        "Smooth and reliable power transfer",
        "Low operational noise",
        "Suitable for heavy-duty industrial applications",
        "Designed for continuous operation",
      ],
    },
  ],
}