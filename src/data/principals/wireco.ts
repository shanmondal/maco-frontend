import { Solution } from "@/shared/types/sbu";

import wirecoHero from "@/assets/images/principles/wireco/wirecoHero.png";
import wirecoImage from "@/assets/images/principles/wireco/wirecoImage.png";
import wirecoLogo from "@/assets/logos/wirecoLogo.png";

export const wireco: Solution = {
  id: "wireco",
  principal: "WIRECO ",
  title: "High Performance Mining Ropes",
  description:
    "Premium wire ropes engineered for underground and surface mining, delivering exceptional strength, durability and extended service life.",

  tags: [
    "Mining",
    "Wire Ropes",
    "High Performance",
  ],

  image: wirecoImage,
  logo: wirecoLogo,
  heroImage: wirecoHero,
  slug: "wireco",

  about: {
    title: "High Performance Wire Rope Solutions for Mining",

    description:
      "WireCo CASAR is globally recognized for manufacturing premium mining wire ropes designed for the most demanding underground and surface mining applications. Engineered using advanced manufacturing technology and rigorously tested for performance, CASAR ropes offer exceptional breaking strength, superior rotation resistance and outstanding service life. As the authorized partner in India, Maco delivers reliable WireCo CASAR solutions backed by technical expertise and nationwide support.",

    highlights: [
      "Global leader in premium mining wire ropes",
      "High breaking strength & superior durability",
      "Excellent rotation resistance",
      "Long service life in demanding mining operations",
    ],
  },

  products: [
    {
      id: "high-performance-mining-ropes",

      title: "High Performance Mining Ropes",

      image: wirecoImage,

      description:
        "High-performance CASAR wire ropes engineered for underground and surface mining operations, providing exceptional strength, reliability and long-lasting performance in critical lifting and hoisting applications.",

      tags: [
        "Mining",
        "Wire Rope",
        "Underground",
      ],

      features: [
        "High breaking load capacity",
        "Excellent rotation resistance",
        "Extended service life",
        "Advanced wire rope construction",
        "Designed for demanding mining applications",
      ],
    },
  ],
}