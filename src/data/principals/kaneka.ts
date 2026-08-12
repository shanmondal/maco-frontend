//kaneka
import kanekaHero from "@/assets/images/principles/kaneka/kanekaHero.png"
import kanekaImage from "@/assets/images/principles/kaneka/kanekaImage.png"
import apicalFilmImage  from "@/assets/images/principles/kaneka/kanekaImage.png"
import kanekaLogo from "@/assets/logos/kanekaLogo.png"
import { Solution } from "@/shared/types/sbu"

export const kaneka:Solution={
  id: "kaneka-apical-polyimide-film",
  principal: "KANEKA",
  title: "APICAL® Polyimide Film",
  slug: "kaneka-apical-polyimide-film",

  description:
    "Ultra heat-resistant APICAL® Polyimide Films engineered for railway traction motors, generators, transformers, and high-performance electrical insulation applications.",

  tags: [
    "Railways",
    "Electrical Insulation",
    "Heat Resistant",
  ],

  image: kanekaImage,
  logo: kanekaLogo,
  heroImage: kanekaHero,

  products: [
    {
      id: "apical-polyimide-film",

      title: "APICAL® Polyimide Film",

      description:
        "APICAL® Polyimide Film is an ultra heat-resistant insulation material developed using Kaneka's advanced high polymer technologies. Widely used in locomotive traction motors, generators, transformers, wire & cable insulation, flexible printed circuits, and specialty electrical applications, it delivers outstanding thermal stability, electrical insulation, and long-term reliability in demanding railway environments.",

      image: apicalFilmImage,

      tags: [
        "Polyimide",
        "Heat Resistant",
        "Railways",
      ],

      features: [
        "Ultra heat-resistant polyimide insulation film",
        "Excellent thermal and electrical stability",
        "Designed for locomotive traction motors",
        "Used in generators, transformers and wire & cable",
        "High reliability for demanding railway applications",
      ],
    },
  ],

  about: {
    title:"APICAL® Polyimide Film",
    description:
      "Kaneka North America LLC's APICAL® Division manufactures premium polyimide films developed through proprietary high polymer technologies. APICAL® films are trusted worldwide for applications requiring exceptional heat resistance, electrical insulation, and long service life. MACO supplies Kaneka APICAL® Polyimide Films for Indian Railways, supporting critical locomotive traction motor insulation systems.",

    highlights: [
      "Ultra heat-resistant polyimide film technology",
      "Superior electrical insulation performance",
      "Used in railway traction motors and generators",
      "Ideal for wire & cable and transformer insulation",
      "Supplied by MACO to Indian Railways",
    ],
  },
}