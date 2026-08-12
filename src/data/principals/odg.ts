
//odg
import odgImg  from "@/assets/images/principles/odg/bogieGearImage.png"
import odgHero  from "@/assets/images/principles/odg/odgHero.png"
import inputShaftImage  from "@/assets/images/principles/odg/inputShaftImage.png"
import bogieGearImage  from "@/assets/images/principles/odg/bogieGearImage.png"
import compressorGearImage  from "@/assets/images/principles/odg/compressorGearImage.png"
import planetaryCarrierImage  from "@/assets/images/principles/odg/planetaryCarrierImage.png"
import odgLogo  from "@/assets/logos/odgLogo.png" 
import { Solution } from "@/shared/types/sbu"

export const odg : Solution = {
  id: "odg-shaft-carriers-gears",
  principal: "ODG",
  title: "Shaft Carriers & Precision Gears",
  slug: "odg-shaft-carriers-gears",

  description:
    "High-precision shaft carriers, gears and drivetrain components engineered for HHP diesel locomotives and demanding railway transmission applications.",

  tags: [
    "Railways",
    "Precision Gears",
    "Shaft Carriers",
  ],

  image: odgImg,
  logo: odgLogo,
  heroImage: odgHero,

  about: {
    title: "Over 60 Years of Precision Gear Manufacturing",

    description:
      "Since 1962, Ontario Drive & Gear (ODG) has been a trusted manufacturer of precision gears, shafts and transmission components for heavy-duty industrial and railway applications. With advanced manufacturing technologies and decades of engineering expertise, ODG delivers high-quality drivetrain components for HHP diesel locomotives. As ODG's trusted partner, Maco supplies genuine products backed by dependable technical support and nationwide service for Indian Railways.",

    highlights: [
      "Over 60 years of precision gear manufacturing",
      "Advanced gear & transmission engineering",
      "High-quality components for HHP diesel locomotives",
      "Reliable supply and technical support across India",
    ],
  },

  products: [
    {
      id: "input-shaft",

      title: "Input Shaft",

      image: inputShaftImage,

      description:
        "Precision-machined input shafts manufactured for heavy-duty locomotive transmission systems, delivering reliable torque transfer, long service life and high dimensional accuracy.",

      tags: [
        "Input Shaft",
        "Railways",
        "Transmission",
      ],

      features: [
        "Precision-machined alloy steel construction",
        "High torque transmission capability",
        "Excellent wear resistance",
        "Designed for HHP diesel locomotives",
        "Long operational life",
      ],
    },

    {
      id: "planetary-carriers",

      title: "Planetary Carrier Shafts",

      image: planetaryCarrierImage,

      description:
        "Heavy-duty planetary carrier shafts engineered for locomotive gearbox assemblies, providing superior strength, load distribution and reliable performance under demanding railway operations.",

      tags: [
        "Planetary Carrier",
        "Railways",
        "Gearbox",
      ],

      features: [
        "High-strength precision forging",
        "Excellent load carrying capacity",
        "Optimized for planetary gear systems",
        "Superior fatigue resistance",
        "Reliable long-term operation",
      ],
    },

    {
      id: "bogie-gear-set",

      title: "Bogie Gear Set",

      image: bogieGearImage,

      description:
        "High-performance bogie gear sets manufactured with advanced gear cutting and grinding technologies to ensure smooth power transmission and long-lasting railway performance.",

      tags: [
        "Bogie Gear",
        "Railways",
        "Power Transmission",
      ],

      features: [
        "Precision hobbed and ground gears",
        "High efficiency power transmission",
        "Low noise operation",
        "Excellent dimensional accuracy",
        "Built for heavy-duty railway service",
      ],
    },

    {
      id: "compressor-gears",

      title: "Compressor Gears",

      image: compressorGearImage,

      description:
        "Precision compressor gears engineered for locomotive compressor systems, ensuring reliable operation, high efficiency and extended service life in demanding railway environments.",

      tags: [
        "Compressor",
        "Precision Gears",
        "Railways",
      ],

      features: [
        "Precision-machined gear profiles",
        "Excellent load distribution",
        "High durability under continuous operation",
        "Optimized for locomotive compressors",
        "Manufactured to stringent quality standards",
      ],
    },
  ],
}