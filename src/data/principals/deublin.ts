// src/data/principals/deublin.ts

import { Solution } from "@/shared/types/sbu";

import deublinHero from "@/assets/images/principles/deublin/deublinHero.png";
import deublinCard from "@/assets/images/principles/deublin/deublin-card.png";
import deublinLogo from "@/assets/logos/deublinLogo.png";

import { deublinProducts } from "./deublin/products";

export const deublin: Solution = {
  id: "deublin",
  slug: "deublin",

  principal: "DEUBLIN",

  title: "Rotary Unions",

  description:
    "DEUBLIN is the world's leading manufacturer of rotary unions and steam joints for transferring fluids, steam, air, hydraulic oil and other media into rotating equipment across steel, paper, machine tools, energy and industrial applications.",

  image: deublinCard,
  logo: deublinLogo,
  heroImage: deublinHero,

  tags: [
    "Rotary Unions",
    "Steel",
    "Machine Tools",
  ],

  about: {
    title: "World Leader in Rotary Union Technology",

    description:
      "For decades, DEUBLIN has been the global benchmark in rotary union technology, delivering high-performance solutions for transferring steam, water, coolant, hydraulic oil, air, vacuum and other media into rotating machinery. Maco Corporation is the authorized partner for DEUBLIN products in India, providing technical support, application engineering and genuine products across multiple industries.",

    highlights: [
      "Global leader in rotary union technology",
      "Solutions for steel, paper, machine tools & energy industries",
      "Supports steam, water, coolant, air, vacuum & hydraulic applications",
      "Authorized DEUBLIN partner in India",
    ],
  },

  products: deublinProducts,
};