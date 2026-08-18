import placeholderProduct from '@/assets/images/products/drives-transmission/gewes-card.png';

import npkLogo from "@/assets/logos/npkLogo.png";
import mostLogo from "@/assets/logos/mostLogo.png";
import eatonLogo from "@/assets/logos/eatonLogo.png";
import gardnerDenverLogo from "@/assets/logos/gardner-denverLogo.png";
import hawkLogo from "@/assets/logos/hawkLogo.png";
import otecoLogo from "@/assets/logos/otecoLogo.jpg";
import rimeraLogo from "@/assets/logos/rimeraLogo.jpg";
import taimWeserLogo from "@/assets/logos/taimWeserLogo.png";
import clevelandGearLogo from "@/assets/logos/clevelandGearLogo.png";
import coneDriveLogo from "@/assets/logos/coneDriveLogo.png";
import smalleyLogo from "@/assets/logos/smalleyLogo.png";
import schaafLogo from "@/assets/logos/schaafLogo.png";

import { SBU } from "@/shared/types/sbu";
import { npki } from '@/data/principals/npki';
import { gardnerdenver } from '@/data/principals/gardnerdenver';
import { eaton } from '@/data/principals/eaton';
import { mostoil } from '@/data/principals/mostoil';
import { hawk } from '@/data/principals/hawk';
import { oteco } from '@/data/principals/oteco';
import { rimera } from '@/data/principals/rimera';
import { taimweser } from '@/data/principals/taimweser';
import { cleveland } from '@/data/principals/cleveland';
import { conedrive } from '@/data/principals/conedrive';

export const oilGasSolutions: SBU = {
  id: "oil-gas",
  name: "Oil & Gas",
  href: "/sbu/oilandgas",

  solutions: [
    npki,gardnerdenver,eaton,mostoil,hawk,oteco,rimera,taimweser,cleveland,conedrive,
    // {
    //   id: "npk-composite-mats",
    //   principal: "NPK",
    //   title: "Advanced Composite Mats",
    //   description:
    //     "Heavy-duty HDPE composite mats for drilling sites, temporary roads, equipment access and ground protection.",
    //   tags: ["Ground Protection", "Heavy Duty", "Oilfield"],
    //   image: placeholderProduct,
    //   logo: npkLogo,
    //   slug: "npk-composite-mats",
    // },

    // {
    //   id: "mostoil-products",
    //   principal: "MOST",
    //   title: "Tubing Rotators & Oilfield Tools",
    //   description:
    //     "Original MOST Oil products engineered for tubing handling, well servicing and demanding oilfield operations.",
    //   tags: ["Tubing", "Oilfield", "Reliable"],
    //   image: placeholderProduct,
    //   logo: mostLogo,
    //   slug: "mostoil-products",
    // },

    // {
    //   id: "eaton-oil-gas",
    //   principal: "EATON",
    //   title: "Clutches & Braking Systems",
    //   description:
    //     "Industrial clutch and braking solutions for drilling rigs, hoisting systems and critical oil & gas equipment.",
    //   tags: ["Clutches", "Brakes", "Heavy Duty"],
    //   image: placeholderProduct,
    //   logo: eatonLogo,
    //   slug: "eaton-oil-gas",
    // },

    // {
    //   id: "gardner-denver-pumps",
    //   principal: "GARDNER DENVER",
    //   title: "Industrial Pumps",
    //   description:
    //     "High-performance pumps built for drilling, fluid transfer and demanding oil & gas applications.",
    //   tags: ["Pumps", "Drilling", "High Performance"],
    //   image: placeholderProduct,
    //   logo: gardnerDenverLogo,
    //   slug: "gardner-denver-pumps",
    // },

    // {
    //   id: "hawk-drill-pipe-spinners",
    //   principal: "HAWK INDUSTRIES",
    //   title: "Drill Pipe Spinners",
    //   description:
    //     "Reliable drill pipe spinner systems designed to improve drilling efficiency and operational safety.",
    //   tags: ["Drilling", "Performance", "Safety"],
    //   image: placeholderProduct,
    //   logo: hawkLogo,
    //   slug: "hawk-drill-pipe-spinners",
    // },

    // {
    //   id: "oteco-valves",
    //   principal: "OTECO",
    //   title: "Float Valves & Gate Valves",
    //   description:
    //     "Premium drilling components including float valves, gate valves, pistons and related oilfield equipment.",
    //   tags: ["Valves", "Pistons", "Oilfield"],
    //   image: placeholderProduct,
    //   logo: otecoLogo,
    //   slug: "oteco-valves",
    // },

    // {
    //   id: "rimera-products",
    //   principal: "RIMERA GROUP",
    //   title: "Oilfield Equipment",
    //   description:
    //     "Premium drilling, completion and production equipment from the Rimera Group.",
    //   tags: ["Drilling", "Production", "Premium"],
    //   image: placeholderProduct,
    //   logo: rimeraLogo,
    //   slug: "rimera-products",
    // },

    // {
    //   id: "eaton-filtration",
    //   principal: "EATON",
    //   title: "Industrial Filtration Systems",
    //   description:
    //     "Advanced filtration solutions for protecting critical oil & gas process equipment and systems.",
    //   tags: ["Filtration", "Process", "Protection"],
    //   image: placeholderProduct,
    //   logo: eatonLogo,
    //   slug: "eaton-filtration",
    // },

    // {
    //   id: "taim-weser",
    //   principal: "TAIM WESER",
    //   title: "Waste Treatment Solutions",
    //   description:
    //     "Complete waste handling and treatment systems supporting sustainable industrial operations.",
    //   tags: ["Waste Treatment", "Industrial", "Environment"],
    //   image: placeholderProduct,
    //   logo: taimWeserLogo,
    //   slug: "taim-weser",
    // },

    // {
    //   id: "cleveland-gear",
    //   principal: "CLEVELAND GEAR",
    //   title: "Worm Gears & Custom Drives",
    //   description:
    //     "Heavy-duty worm gear reducers and custom drive systems for industrial applications.",
    //   tags: ["Gear Drives", "Custom", "Heavy Duty"],
    //   image: placeholderProduct,
    //   logo: clevelandGearLogo,
    //   slug: "cleveland-gear",
    // },

    // {
    //   id: "cone-drive",
    //   principal: "CONE DRIVE",
    //   title: "Precision Gearboxes",
    //   description:
    //     "High-precision gearbox solutions delivering exceptional torque, accuracy and long service life.",
    //   tags: ["Gearboxes", "Precision", "Torque"],
    //   image: placeholderProduct,
    //   logo: coneDriveLogo,
    //   slug: "cone-drive",
    // },

    // {
    //   id: "smalley-retaining-rings",
    //   principal: "SMALLEY",
    //   title: "Retaining Rings & Wave Springs",
    //   description:
    //     "Precision retaining rings, wave springs and fastening solutions for critical industrial assemblies.",
    //   tags: ["Retaining Rings", "Wave Springs", "Precision"],
    //   image: placeholderProduct,
    //   logo: smalleyLogo,
    //   slug: "smalley-retaining-rings",
    // },

    // {
    //   id: "schaaf-hydraulic-components",
    //   principal: "SCHAAF",
    //   title: "Hydraulic Nuts & Bolt Tensioners",
    //   description:
    //     "Premium hydraulic nuts, bolt tensioning systems and high-pressure hydraulic components.",
    //   tags: ["Hydraulic", "Bolt Tensioning", "High Pressure"],
    //   image: placeholderProduct,
    //   logo: schaafLogo,
    //   slug: "schaaf-hydraulic-components",
    // },
  ],
};