import { Solution } from "@/shared/types/sbu";

import genieHero from "@/assets/images/principles/genie/access-hero.jpg";
import genieCard from "@/assets/images/principles/genie/genie.jpg";
import genieLogo from "@/assets/logos/geneiLogo.png";

import { genieProducts } from "./genie/products";

export const genie: Solution = {
  id: "genie",
  slug: "genie",

  principal: "GENIE",

  title: "Mobile Elevated Work Platforms",

  description:
    "Genie is a global leader in mobile elevated work platforms, offering a comprehensive range of boom lifts, scissor lifts and other access equipment designed to provide safe, efficient and reliable access for elevated work applications.",

  image: genieCard,
  logo: genieLogo,
  heroImage: genieHero,

  tags: [
    "Boom Lifts",
    "Scissor Lifts",
    "Access Equipment",
  ],

  about: {
    title: "Leading Solutions for Elevated Access",

    description:
      "Genie offers a wide range of mobile elevated work platforms designed for construction, maintenance, industrial, infrastructure and other elevated access applications. The Genie portfolio includes articulated and telescopic boom lifts, standard and rough-terrain scissor lifts, aerial work platforms, vertical mast lifts and Xtra Capacity machines. Maco Corporation provides Genie access equipment solutions in India with product support and application expertise.",

    highlights: [
      "Comprehensive range of mobile elevated work platforms",
      "Articulated and telescopic boom lift solutions",
      "Standard and rough-terrain scissor lifts",
      "Aerial work platforms and vertical mast lifts",
      "Xtra Capacity solutions for demanding applications",
    ],
  },

  products: genieProducts,
};