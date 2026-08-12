//miller
import millerImg  from "@/assets/images/principles/Miller/miller.png"
import millerHero  from "@/assets/images/principles/Miller/millerHero.png"
import millerLogo  from "@/assets/logos/millerLogo.png" 
import { Solution } from "@/shared/types/sbu"

export const miller :Solution = {
  id: "miller-rail-parts",
  principal: "MILLER INGENUITY",
  title: "Original Rail Parts",
  slug: "miller-rail-parts",

  description:
    "High-quality locomotive rail parts including gaskets, tube assemblies and special washers engineered for traction motors, gear cases and railway maintenance applications.",

  tags: [
    "Railways",
    "Locomotive Parts",
    "Gear Case",
  ],

  image: millerImg,
  logo: millerLogo,
  heroImage: millerHero,

  about: {
    title: "Trusted Railway Components for Locomotive Performance",

    description:
      "Miller Ingenuity is a leading manufacturer of precision railway components for locomotives, railcars and traction motors. Their product portfolio includes gear case components, traction motor accessories and sealing solutions designed for long service life and dependable performance. As the exclusive supplier of Miller products to Indian Railways, Maco delivers genuine products backed by nationwide technical support and reliable service.",

    highlights: [
      "Leading manufacturer of railway components",
      "Exclusive supplier to Indian Railways through Maco",
      "High-quality locomotive and traction motor parts",
      "Designed for durability and long service life",
    ],
  },

  products: [
    {
      id: "rail-parts",

      title: "Original Rail Parts",

      image: millerImg,

      description:
        "Comprehensive range of genuine Miller Ingenuity railway components including gaskets, tube assemblies and special washers for locomotives, traction motors and gear case applications.",

      tags: [
        "Gasket",
        "Tube Assembly",
        "Washer",
      ],

      features: [
        "High-quality locomotive gaskets",
        "Precision tube assemblies",
        "Special railway-grade washers",
        "Suitable for traction motors and gear cases",
        "Genuine Miller Ingenuity components",
      ],
    },
  ],
}