// reinosa
import { Solution } from "@/shared/types/sbu";

import reinosaHero from "@/assets/images/principles/reinosa/reinosaHero.png";
import reinosaLogo from "@/assets/logos/reinosaLogo.png";

import backupRollsForgedImage from "@/assets/images/principles/reinosa/backupRollsForgedImage.png";
import workRollsForgedImage from "@/assets/images/principles/reinosa/workRollsForgedImage.png";
import workRollsHotStripImage from "@/assets/images/principles/reinosa/workRollsHotStripImage.png";
import longProductsRollsImage from "@/assets/images/principles/reinosa/longProductsRollsImage.png";

export const reinosa: Solution = {
  id: "reinosa",

  principal: "reinosa",

  title: "Forged Rolling Mill Rolls ",

  description:
    "Premium forged rolling mill rolls engineered for maximum wear resistance, dimensional accuracy and long service life across modern steel rolling applications.",

  tags: [
    "Forged Rolls",
    "Rolling Mills",
    "Steel",
  ],

  image: backupRollsForgedImage,
  logo: reinosaLogo,
  heroImage: reinosaHero,
  slug: "reinosa",

  about: {
    title: "World-Class Forged Rolls for Steel Rolling Mills",

    description:
      "Reinosa Forgings & Castings S.L., Spain has been manufacturing premium forged rolling mill rolls since 1964 and is recognized globally for supplying mill builders and integrated steel plants. Certified to ISO 9001 standards, Sidenor combines decades of metallurgical expertise with advanced manufacturing technology to deliver rolls that maximize productivity, wear life and product quality. As a trusted partner, Maco Corporation supplies the complete Sidenor product range across India with strong technical and application support.",

    highlights: [
      "Manufacturing forged rolls since 1964",
      "ISO 9001 certified global manufacturer",
      "Trusted by mill builders & steel plants worldwide",
      "Complete technical support through Maco India",
    ],
  },

  products: [
    {
      id: "backup-rolls-forged",

      title: "Backup Rolls (Forged)",

      image: backupRollsForgedImage,

      description:
        "High-strength forged backup rolls designed to provide exceptional support, wear resistance and rolling stability for hot strip, cold strip and plate mills.",

      tags: [
        "Backup Rolls",
        "Forged",
        "Steel",
      ],

      features: [
        "High wear resistance",
        "Excellent contact fatigue resistance",
        "Designed for Hot Strip Mills",
        "Suitable for Cold Strip Mills",
        "Optimized for Plate Mill applications",
      ],
    },

    {
      id: "work-rolls-forged",

      title: "Work Rolls (Forged)",

      image: workRollsForgedImage,

      description:
        "Precision forged work rolls developed for cold strip mills, providing outstanding wear resistance, mechanical strength and superior rolled strip surface quality.",

      tags: [
        "Work Rolls",
        "Cold Rolling",
        "Forged",
      ],

      features: [
        "High mechanical resistance",
        "Superior wear resistance",
        "Enhanced rolled strip surface finish",
        "Optimized for cold strip mill applications",
        "Manufactured using premium forged steel",
      ],
    },

    {
      id: "work-rolls-hot-strip",

      title: "Work Rolls for Hot Strip Mills & Plate Mills",

      image: workRollsHotStripImage,

      description:
        "Advanced work rolls manufactured for hot strip and plate mills, combining high wear resistance with excellent toughness for demanding rolling operations.",

      tags: [
        "Hot Strip Mill",
        "Plate Mill",
        "Work Rolls",
      ],

      features: [
        "ICDP & Enhanced ICDP grades available",
        "High Chromium Iron / Steel variants",
        "High Speed Steel (HSS) options",
        "Equalizer roll technology",
        "Excellent wear and fatigue resistance",
      ],
    },

    {
      id: "rolls-for-long-products",

      title: "Rolls for Long Products Mills",

      image: longProductsRollsImage,

      description:
        "Comprehensive range of forged and cast rolls for long product rolling mills, engineered for high productivity, long service life and consistent rolling performance.",

      tags: [
        "Long Products",
        "Rolling Mill",
        "Steel",
      ],

      features: [
        "Ductile Iron / Definite Chill / Indefinite Chill grades",
        "Adamite Steel variants",
        "High Speed Steel (HSS)",
        "Forged Steel options",
        "Optimized for superior wear resistance and toughness",
      ],
    },
  ],
};