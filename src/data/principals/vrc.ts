//vrc
import vrcImg  from "@/assets/images/principles/vrc/vrc.avif"
import vrcHero  from "@/assets/images/principles/vrc/vrcHero.png"
import vrcLogo  from "@/assets/logos/vrcLogo.png"
import { Solution } from "@/shared/types/sbu"

export const vrc :Solution= {
  id: "vrc-water-pumps-repair-kits",
  principal: "VRC",
  title: "Water Pumps & Repair Kits",
  slug: "vrc-water-pumps-repair-kits",

  description:
    "High-performance water pumps and repair kits engineered for HHP diesel locomotives, ensuring reliable engine cooling, long service life and dependable railway operations.",

  tags: [
    "Railways",
    "Water Pumps",
    "Repair Kits",
  ],

  image: vrcImg,
  logo: vrcLogo,
  heroImage: vrcHero,

  about: {
    title: "Trusted Water Pump Solutions for Diesel Locomotives",

    description:
      "Since its inception, VRC Industries has built extensive expertise in supplying high-quality components for the locomotive, industrial and military sectors. Specializing in water pumps and water pump repair kits, VRC delivers reliable cooling system solutions designed for demanding railway applications. As the trusted and exclusive partner of VRC, Maco supplies genuine products to Indian Railways while providing dependable technical support and nationwide service.",

    highlights: [
      "Specialized expertise in locomotive cooling systems",
      "Exclusive supplier to Indian Railways through Maco",
      "Reliable water pumps for HHP diesel locomotives",
      "Complete repair kits for efficient maintenance",
    ],
  },

  products: [
    {
      id: "water-pumps-repair-kits",

      title: "Water Pumps & Repair Kits",

      image: vrcImg,

      description:
        "Complete water pump assemblies and repair kits designed for HHP diesel locomotives. Manufactured for dependable engine cooling, simplified maintenance and extended operational life under demanding railway conditions.",

      tags: [
        "Water Pump",
        "Repair Kit",
        "Railways",
      ],

      features: [
        "Complete water pump repair kit",
        "High-performance locomotive water pumps",
        "Designed for HHP diesel locomotives",
        "Improves cooling system reliability",
        "Simplifies maintenance and overhaul",
      ],
    },
  ],
}