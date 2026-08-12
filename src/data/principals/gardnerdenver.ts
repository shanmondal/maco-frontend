//gardnerDenver
import gardnerDenverHero from "@/assets/images/principles/gardnerdenver/gardnerDenverHero.png"
import gardnerDenverImage from "@/assets/images/principles/gardnerdenver/gardnerDenverImage.jpg"
import gardnerDenverLogo from "@/assets/logos/gardner-denverLogo.png"
import { Solution } from "@/shared/types/sbu"

export const gardnerdenver : Solution ={
  id: "gardner-denver-air-compressors",
  principal: "GARDNER DENVER",
  title: "Locomotive Air Compressors",
  slug: "gardner-denver-air-compressors",

  description:
    "Heavy-duty air compressors engineered for diesel-electric locomotives, delivering reliable compressed air for braking systems and auxiliary railway applications.",

  tags: [
    "Railways",
    "Air Compressors",
    "Locomotives",
  ],

  image: gardnerDenverImage,
  logo: gardnerDenverLogo,
  heroImage: gardnerDenverHero,

  about: {
    title: "About Gardner Denver",

    description:
      "Gardner Denver has been manufacturing locomotive air compressors and compressor-exhausters since 1935. Designed specifically for diesel-electric locomotives, these compressors provide reliable compressed air for braking systems and other critical auxiliary functions. Through its partnership with Gardner Denver, Maco supplies Indian Railways with high-quality air compressors supported by genuine spare parts, maintenance services and compressor overhauling expertise.",

    highlights: [
      "Manufacturing locomotive compressors since 1935",
      "Available in 3, 4 and 6 cylinder configurations",
      "Water-cooled and air-cooled compressor options",
      "Supported by Maco's spares and overhaul services",
    ],
  },

  products: [
    {
      id: "locomotive-air-compressors",

      title: "Locomotive Air Compressors",

      image: gardnerDenverImage,

      description:
        "High-performance locomotive air compressors designed to operate railway braking systems and auxiliary equipment. Engineered for long service life, easy maintenance and dependable operation in demanding railway environments.",

      tags: [
        "Railways",
        "Air Compressors",
        "Heavy Duty",
      ],

      features: [
        "Designed for diesel-electric locomotives",
        "Available in 3, 4 and 6 cylinder models",
        "Water-cooled and air-cooled variants",
        "Reliable compressed air for braking systems",
        "Supported with genuine spares and overhaul services",
      ],
    },
  ],
}