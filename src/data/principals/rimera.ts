// Rimera Group
import rimeraHero from '@/assets/images/principles/rimera/rimeraHero.png';

import artificialLiftImage from '@/assets/images/principles/rimera/artificialLiftImage.png';
import whiteWellImage from '@/assets/images/principles/rimera/whiteWellImage.png';

import rimeraLogo from '@/assets/logos/rimeraLogo.jpg';
import { Solution } from '@/shared/types/sbu';


export const rimera:Solution = {
  id: "rimera",
  principal: "RIMERA GROUP",

  title: "Oil Production Equipment & Oilfield Solutions",

  description:
    "Rimera Group brings together oil production equipment manufacturers and oilfield service providers serving fuel and energy companies with advanced equipment and engineering solutions.",

  tags: [
    "Oil & Gas",
    "Oilfield Equipment",
    "Artificial Lift",
  ],

  image: artificialLiftImage,
  logo: rimeraLogo,
  heroImage: rimeraHero,
  slug: "rimera",

  about: {
    title: "Advanced Equipment & Engineering Solutions for the Oil Industry",

    description:
      "Rimera Group incorporates oil production equipment manufacturers and oilfield service providers serving fuel and energy companies. The group brings together leading domestic oil and gas machine engineering enterprises, including the Alnas and Izhneftemash plants, as well as the Rimera-Service network of service centres in key oil-producing regions of Russia.",

    highlights: [
      "Oil production equipment and oilfield engineering solutions",
      "Leading domestic oil and gas machine engineering enterprises",
      "Advanced manufacturing and production facilities",
      "Oilfield service network supporting key producing regions",
    ],
  },

  products: [
    {
      id: "artificial-lift",
      title: "Artificial Lift",

      image: artificialLiftImage,

      description:
        "Advanced artificial lift equipment developed by Rimera Group enterprises for modern oil production operations. The group's products are designed to meet stringent modern industry standards and address the evolving requirements of the oil and gas market.",

      tags: [
        "Artificial Lift",
        "Oil Production",
        "Oil & Gas",
      ],

      features: [
        "Designed for oil production applications",
        "Manufactured to stringent industry standards",
        "Advanced oilfield engineering",
        "Developed for demanding production environments",
        "Focused on modern oil production requirements",
      ],
    },

    {
      id: "white-well",
      title: "White Well",

      image: whiteWellImage,

      description:
        "White Well represents advanced industrial production capabilities within Rimera Group's modernization program, supporting the manufacture of large-diameter pipes, pipeline components, electric steel products and finishing operations for oil pipes.",

      tags: [
        "White Well",
        "Pipe Production",
        "Oil & Gas",
      ],

      features: [
        "Large-diameter pipe production",
        "Pipeline parts manufacturing",
        "Electric steel production",
        "Oil pipe finishing capabilities",
        "Advanced industrial production facilities",
      ],
    },
  ],
};