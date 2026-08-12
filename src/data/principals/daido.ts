import daidoBearingImage from "@/assets/images/principles/daido/Daido.jpg"

import daidoLogo from "@/assets/images/principles/daido/DaidoLogo.png"
import daidoHero from "@/assets/images/principles/daido/daidoHero.png"
import { Solution } from "@/shared/types/sbu"
export const daido: Solution= {
  id: "daido-turbocharger-bearings",
  principal: "DAIDO METAL",
  title: "Industrial Bearings",
  slug: "daido-turbocharger-bearings",
  description:
    "Daido Industrial Bearings manufactures premium plain bearings, bushings, thrust bearings and turbocharger bearings for heavy-duty diesel locomotives and other rotating industrial machinery.",
  tags: ["Railways", "Bearings", "Heavy Duty"],
  image: daidoBearingImage,
  logo: daidoLogo,
  heroImage: daidoHero,

  about: {
    title: "About Daido Metal",
    description:
      "Daido Industrial Bearings Europe Limited, based in Ilminster, Somerset, UK, is a leading manufacturer of high-quality plain bearings, bushings, thrust bearings and turbocharger bearings. Designed for heavy-duty diesel locomotives and a wide range of rotating and reciprocating industrial machinery, Daido products are trusted for their precision engineering, durability and long service life in demanding railway applications.",
      highlights: [
  "Premium bearings for railway diesel locomotives",
  "Specialists in turbocharger and thrust bearings",
  "High wear resistance and long service life",
  "Precision engineered in the United Kingdom",
],
  },

  products: [
    {
      id: "turbocharger-bearing",
      title: "Turbocharger Bearings",
      description:
        "High-performance turbocharger bearings engineered for medium-speed diesel locomotive engines, delivering reliable operation, reduced friction and extended service life under demanding railway conditions.",
      image: daidoBearingImage,
      tags: ["Railways", "Bearings", "Turbocharger"],
      features: [
        "Plain, bush and thrust bearing solutions",
        "Designed for medium-speed diesel locomotives",
        "High wear resistance and durability",
        "Precision manufactured for reliable performance",
        "Suitable for rotating and reciprocating machinery",
      ],
    },
  ],
}