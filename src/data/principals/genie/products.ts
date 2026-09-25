import type { GenieProduct } from "./types";
// boom/articulated
import genieZ3020N from "@/assets/images/principles/genie/z-30-20-n.jpg";
import genieZ3020NRJ from "@/assets/images/principles/genie/z-30-20-n-rj.jpg";
import genieZ3422N from "@/assets/images/principles/genie/z-34-22-n.jpg";
import genieZ3422DC from "@/assets/images/principles/genie/z-34-22-dc.jpg";
// boom/telescopic images
import genieSX150 from "@/assets/images/principles/genie/sx-150.jpg";
import genieSX180 from "@/assets/images/principles/genie/sx-180.jpg";
import genieS40XC from "@/assets/images/principles/genie/s-40-xc.jpg";
import genieS45XC from "@/assets/images/principles/genie/s-45-xc.jpg";
//scissor/standard
import genieGS2632 from "@/assets/images/principles/genie/gs-2632.jpg";
import genieGS2646 from "@/assets/images/principles/genie/gs-2646.jpg";
import genieGS3232 from "@/assets/images/principles/genie/gs-3232.jpg";
import genieGS3246 from "@/assets/images/principles/genie/gs-3246.jpg";
//scissor/rough-terrain
import genieGS2669RT from "@/assets/images/principles/genie/gs-2669-rt.jpg";
import genieGS2669DC from "@/assets/images/principles/genie/gs-2669-dc.jpg";
import genieGS3369RT from "@/assets/images/principles/genie/gs-3369-rt.jpg";
import genieGS3369DC from "@/assets/images/principles/genie/gs-3369-dc.jpg";
//"others" → subType: "aerial-work-platforms".

import genieAWP20S from "@/assets/images/principles/genie/awp-20s.jpg";
import genieAWP25S from "@/assets/images/principles/genie/awp-25s.jpg";
import genieAWP30S from "@/assets/images/principles/genie/awp-30s.jpg";
import genieAWP36S from "@/assets/images/principles/genie/awp-36s.jpg";
//"others" → subType: "vertical mast lifts"
import genieGR12 from "@/assets/images/principles/genie/gr-12.jpg";
import genieGR15 from "@/assets/images/principles/genie/gr-15.jpg";
import genieGR20 from "@/assets/images/principles/genie/gr-20.jpg";
import genieGR26J from "@/assets/images/principles/genie/gr-26j.jpg";
// "others" → subType: "xtra-capacity"
import s85XcImage from '@/assets/images/principles/genie/s85-xc.jpg';
import s65XcAndS65TraxImage from '@/assets/images/principles/genie/s65-xc-and-s65-trax.jpg';
import s45XcImage from '@/assets/images/principles/genie/s45-xc.jpg';
import s40XcImage from '@/assets/images/principles/genie/s40-xc.jpg';
export const genieProducts: GenieProduct[] = [
  // boom/articulated
  {
    id: "z-30-20-n",
    slug: "z-30-20-n",
    model: "Z-30/20 N",
    image: genieZ3020N,

    liftType: "boom",
    subType: "articulated",

    description:
      "The Genie Z-30/20 N articulating boom lift offers quiet, emission-free operation in the most sensitive work environments. With this Genie narrow electric lift, operators can easily drive through standard doorways, work close to buildings or around obstacles, and access overhead work from aisles and other congested areas.",

    maxWorkingHeightFt: 36.54,
    maxWorkingHeightM: 11.14,

    platformCapacityKg: 227,

    maxHorizontalReachM: 6.53,

    machineWidthM: 1.19,
    machineLengthM: 5.11,

    powerSource: "battery operated",
  },
  {
  id: "z-30-20-n-rj",
  slug: "z-30-20-n-rj",
  model: "Z-30/20 N RJ",
  image: genieZ3020NRJ,

  liftType: "boom",
  subType: "articulated",

  description:
    "The Genie Z-30/20 N RJ articulating boom lift offers quiet, emission-free operation in the most sensitive work environments, and includes a rotating jib for 180° of horizontal rotation. Similar to the Z-30/20 N, when the machine must be driven significant distances, the Genie bi-energy system combines the benefits of a 48V DC machine with the versatility of a diesel-powered generator.",

  maxWorkingHeightFt: 35.72,
  maxWorkingHeightM: 10.89,

  platformCapacityKg: 227,

  maxHorizontalReachM: 6.25,

  machineWidthM: 1.19,
  machineLengthM: 5.31,

  powerSource: "battery operated",
},
{
  id: "z-34-22-n",
  slug: "z-34-22-n",
  model: "Z-34/22 N",
  image: genieZ3422N,

  liftType: "boom",
  subType: "articulated",

  description:
    "The Genie Z-34/22 N electric articulating boom lift offers quiet, emission-free operation in the most sensitive work environments, as a 48V DC machine. Motor controller eliminates the need for forward/reverse contactors or speed sensors, reducing complexity and improving reliability of the drive system. Self-leveling platform features 180° powered horizontal rotation for precise positioning and easy operation.",

  maxWorkingHeightFt: 41.07,
  maxWorkingHeightM: 12.52,

  platformCapacityKg: 227,

  maxHorizontalReachM: 6.78,

  machineWidthM: 1.47,
  machineLengthM: 5.72,

  powerSource: "battery operated",
},
{
  id: "z-34-22-dc",
  slug: "z-34-22-dc",
  model: "Z-34/22 DC",
  image: genieZ3422DC,

  liftType: "boom",
  subType: "articulated",

  description:
    "The Genie Z-34/22 DC electric articulating boom lift offers quiet, emission-free operation in the most sensitive work environments. It's a 48V DC machine with a diesel-powered generator acting as a 100 amp battery charger, making it ideal for indoor and outdoor applications.",

  maxWorkingHeightFt: 41.07,
  maxWorkingHeightM: 12.52,

  platformCapacityKg: 227,

  maxHorizontalReachM: 6.78,

  machineWidthM: 1.73,
  machineLengthM: 5.64,
},
// boom/telescopic 
{
  id: "sx-150",
  slug: "sx-150",
  model: "SX-150",
  image: genieSX150,

  liftType: "boom",
  subType: "telescopic",

  description:
    "The Genie SX™-150 telescopic boom offers uncompromising productivity and industry-leading capacity through the full working envelope. This Genie boom is designed to perform in even the most extreme construction, maintenance, telecommunications, gas and oil, chemical maintenance, and large utility applications.",

  maxWorkingHeightFt: 157.51,
  maxWorkingHeightM: 48.02,

  platformCapacityKg: 340,

  maxHorizontalReachM: 24.38,

  machineWidthM: 5.03,
  machineLengthM: 16.18,

  powerSource: "diesel operated",
},
{
  id: "sx-180",
  slug: "sx-180",
  model: "SX-180",
  image: genieSX180,

  liftType: "boom",
  subType: "telescopic",

  description:
    "The highest reaching model in the line-up, the Genie SX™-180 telescopic boom is built to safely and quickly lift operators. It is purpose-built to work on jobsites in the oil and gas industries and in commercial construction, industrial construction and maintenance, and general maintenance applications.",

  maxWorkingHeightFt: 186.50,
  maxWorkingHeightM: 56.86,

  platformCapacityKg: 340,

  maxHorizontalReachM: 24.38,

  machineWidthM: 5.03,
  machineLengthM: 16.18,

  powerSource: "diesel operated",
},
{
  id: "s-40-xc",
  slug: "s-40-xc",
  model: "S-40 XC",
  image: genieS40XC,

  liftType: "boom",
  subType: "telescopic",

  description:
    "The Genie S-40 XC telescopic boom offers dual lift capacity and a smooth operating envelope, making it suitable for heavy lifting in various applications such as construction, bridge inspections, maintenance, and industrial tasks.",

  maxWorkingHeightFt: 46.54,
  maxWorkingHeightM: 14.19,

  platformCapacityKg: 300,

  maxHorizontalReachM: 9.67,

  machineWidthM: 2.49,

  powerSource: "diesel operated",
},
{
  id: "s-45-xc",
  slug: "s-45-xc",
  model: "S-45 XC",
  image: genieS45XC,

  liftType: "boom",
  subType: "telescopic",

  description:
    "The Genie S-45 XC telescopic boom provides dual lift capacity and versatility for heavier lift tasks on construction and industrial sites, accommodating up to three workers with room for tools and materials.",

  maxWorkingHeightFt: 51.56,
  maxWorkingHeightM: 15.72,

  platformCapacityKg: 454,

  maxHorizontalReachM: 11.02,

  machineLengthM: 9.47,

  powerSource: "diesel operated",
},
//scissor/standard
{
  id: "gs-2632",
  slug: "gs-2632",
  model: "GS-2632",
  image: genieGS2632,

  liftType: "scissor",
  subType: "standard",

  description:
    "Ideal for tight spaces, the Genie GS™-2632 slab scissor lift features quiet, emission-free electric operation suitable for both indoor and outdoor construction tasks. With a large platform workspace and high-angle steering, it offers excellent maneuverability. Safety features like folding rails and ground controls further enhance its usability.",

  maxWorkingHeightFt: 32.14,
  maxWorkingHeightM: 9.80,

  platformCapacityKg: 227,

  machineWidthM: 0.81,
  machineLengthM: 2.44,

  powerSource: "battery operated",
},
{
  id: "gs-2646",
  slug: "gs-2646",
  model: "GS-2646",
  image: genieGS2646,

  liftType: "scissor",
  subType: "standard",

  description:
    "Designed for indoor and outdoor construction tasks, the Genie GS™-2646 scissor lift provides zero-emission electric operation and precise maneuverability in tight spaces. It comes with a roll-out platform extension and folding rails for added convenience and safety. Equipped with emergency stop controls and tilt sensors, it ensures a secure working environment for operators, making it suitable for various applications on firm, level surfaces.",

  maxWorkingHeightFt: 32.14,
  maxWorkingHeightM: 9.80,

  platformCapacityKg: 454,

  machineWidthM: 1.16,
  machineLengthM: 2.44,
},
{
  id: "gs-3232",
  slug: "gs-3232",
  model: "GS-3232",
  image: genieGS3232,

  liftType: "scissor",
  subType: "standard",

  description:
    "The quiet and emission-free Genie GS™-3232 slab scissor lift is ideal for operation in sound-sensitive environments. With front-wheel drive and zero inside turning radius, it offers exceptional maneuverability in tight spaces, making it suitable for various indoor and outdoor construction tasks on firm, level surfaces.",

  maxWorkingHeightFt: 37.72,
  maxWorkingHeightM: 11.50,

  platformCapacityKg: 227,

  machineWidthM: 0.81,
  machineLengthM: 2.43,

  powerSource: "battery operated",
},
{
  id: "gs-3246",
  slug: "gs-3246",
  model: "GS-3246",
  image: genieGS3246,

  liftType: "scissor",
  subType: "standard",

  description:
    "The Genie GS™-3246 slab scissor lift is perfect for both indoor and outdoor construction, maintenance, and installation tasks on firm, level surfaces. Featuring quiet, zero-emission electric operation, it ensures a comfortable working environment. Its front-wheel drive and zero inside turning radius enhance maneuverability, while safety features like emergency stop controls and folding rails ensure operator safety during operation.",

  maxWorkingHeightFt: 38.54,
  maxWorkingHeightM: 11.75,

  platformCapacityKg: 318,

  machineWidthM: 1.16,
  machineLengthM: 2.44,

  powerSource: "battery operated",
},
//scissor/rough-terrain
{
  id: "gs-2669-rt",
  slug: "gs-2669-rt",
  model: "GS-2669 RT",
  image: genieGS2669RT,

  liftType: "scissor",
  subType: "rough-terrain",

  description:
    "The Genie GS™-2669 RT rough terrain scissor lift is a tough, construction-oriented four-wheel drive machine with positive traction control, which can increase operator productivity on demanding outdoor worksites. It has up to 45% gradeability for demanding outdoor worksites and proportional lift and drive. It has foam-filled, rough-terrain tires.",

  maxWorkingHeightFt: 31.82,
  maxWorkingHeightM: 9.70,

  platformCapacityKg: 680,

  machineWidthM: 1.75,
  machineLengthM: 3.12,

  powerSource: "diesel operated",
},
{
  id: "gs-2669-dc",
  slug: "gs-2669-dc",
  model: "GS-2669 DC",
  image: genieGS2669DC,

  liftType: "scissor",
  subType: "rough-terrain",

  description:
    "True start-to-finish machine, the Genie GS™-2669 DC rough terrain slab scissor lift is excellent for indoor and outdoor construction, maintenance and installation applications with firm, level surfaces. And, its rough terrain capability means that it excels at driving through dirt, sand and mud.",

  maxWorkingHeightFt: 31.82,
  maxWorkingHeightM: 9.70,

  platformCapacityKg: 680,

  machineWidthM: 1.75,
  machineLengthM: 3.12,

  powerSource: "battery operated",
},
{
  id: "gs-3369-rt",
  slug: "gs-3369-rt",
  model: "GS-3369 RT",
  image: genieGS3369RT,

  liftType: "scissor",
  subType: "rough-terrain",

  description:
    "For increasing productivity on tough, construction-oriented jobsites, the Genie GSM-3369 RT rough terrain scissor lift is a purpose-built four-wheel drive machine with positive traction control — ideal for increasing productivity on demanding outdoor worksites.",

  maxWorkingHeightFt: 38.54,
  maxWorkingHeightM: 11.75,

  platformCapacityKg: 454,

  machineWidthM: 1.75,
  machineLengthM: 3.12,

  powerSource: "diesel operated",
},
{
  id: "gs-3369-dc",
  slug: "gs-3369-dc",
  model: "GS-3369 DC",
  image: genieGS3369DC,

  liftType: "scissor",
  subType: "rough-terrain",

  description:
    "True start-to-finish machine for indoor and outdoor use, the Genie GS™-3369 DC rough terrain slab scissor lift features a patented full-time oscillating axle which automatically adjusts the axle position based on ground conditions. This rough-terrain capability gives the machine the ability to easily drive through dirt, sand and mud between tasks.",

  maxWorkingHeightFt: 38.54,
  maxWorkingHeightM: 11.75,

  platformCapacityKg: 454,

  machineWidthM: 1.75,
  machineLengthM: 3.12,

  powerSource: "battery operated",
},
//"others" → subType: "aerial-work-platforms".
{
  id: "awp-20s",
  slug: "awp-20s",
  model: "AWP-20S",
  image: genieAWP20S,

  liftType: "others",
  subType: "aerial-work-platforms",

  description:
    "The Genie AWP-20S Super Series aerial work platform boasts ease of use, convenience and flexibility thanks to its lightweight maneuverability and durable design. This model is ideal for use in a variety of rental, light-duty construction and maintenance applications.",

  maxWorkingHeightFt: 26.63,
  maxWorkingHeightM: 8.12,

  platformCapacityKg: 159,

  machineWidthM: 0.74,
  machineLengthM: 1.60,

  powerSource: "battery operated",
},
{
  id: "awp-25s",
  slug: "awp-25s",
  model: "AWP-25S",
  image: genieAWP25S,

  liftType: "others",
  subType: "aerial-work-platforms",

  description:
    "The Genie AWP-25S Super Series aerial work platform can be used in a variety of rental, light-duty construction and maintenance applications. Its lightweight design makes it easy to load and transport in pickup trucks.",

  maxWorkingHeightFt: 31.49,
  maxWorkingHeightM: 9.60,

  platformCapacityKg: 159,

  machineWidthM: 0.74,
  machineLengthM: 1.60,

  powerSource: "battery operated",
},

{
  id: "awp-30s",
  slug: "awp-30s",
  model: "AWP-30S",
  image: genieAWP30S,

  liftType: "others",
  subType: "aerial-work-platforms",

  description:
    "Genie AWP-30S Super Series aerial work platforms are an industry favourite due to their ease of use, convenience and flexibility. Quick, one-person setup and simple operation — ideal for use in rental, light-duty construction and maintenance applications.",

  maxWorkingHeightFt: 36.08,
  maxWorkingHeightM: 11.00,

  platformCapacityKg: 159,

  machineWidthM: 0.74,
  machineLengthM: 1.60,

  powerSource: "battery operated",
},
{
  id: "awp-36s",
  slug: "awp-36s",
  model: "AWP-36S",
  image: genieAWP36S,

  liftType: "others",
  subType: "aerial-work-platforms",

  description:
    "With their lightweight maneuverability and durable design, the Genie AWP-36S Super Series aerial work platforms are a versatile option for a wide variety of rental, light-duty construction and maintenance applications.",

  maxWorkingHeightFt: 42.97,
  maxWorkingHeightM: 13.10,

  platformCapacityKg: 159,

  machineWidthM: 0.74,
  machineLengthM: 1.40,

  powerSource: "battery operated",
},
//"others" → subType: "vertical mast lifts"
{
  id: "gr-26j",
  slug: "gr-26j",
  model: "GR-26J",
  image: genieGR26J,

  liftType: "others",
  subType: "vertical-mast-lifts",

  description:
    "The Genie Runabout GR-26J™ Lift is a jib machine that offers outreach capability to get virtually any job done. A 140° rotating jib and 350° non-continuous hydraulic turntable allows for exceptional range of motion and precise positioning. These capabilities combined with the efficient electric drive motors and a low machine weight make the Genie Runabout GR-26J Lift the solution for hard-to-reach jobsite needs.",

  maxWorkingHeightFt: 32.47,
  maxWorkingHeightM: 9.90,

  platformCapacityKg: 227,

  machineWidthM: 1.14,
  machineLengthM: 2.76,

  powerSource: "battery operated",
},
{
  id: "gr-20",
  slug: "gr-20",
  model: "GR-20",
  image: genieGR20,

  liftType: "others",
  subType: "vertical-mast-lifts",

  description:
    "Genie Runabout GR™-20 Lifts are compact, low-weight machines that increase productivity on the job thanks to their ability to fit through doorways and in most passenger elevators. And, it can be driven through doorways with operator on board. A zero inside turning radius and full elevation drive feature also contribute to these models’ increased productivity.",

  maxWorkingHeightFt: 26.31,
  maxWorkingHeightM: 8.02,

  platformCapacityKg: 159,

  machineWidthM: 0.80,
  machineLengthM: 1.35,

  powerSource: "battery operated",
},
{
  id: "gr-15",
  slug: "gr-15",
  model: "GR-15",
  image: genieGR15,

  liftType: "others",
  subType: "vertical-mast-lifts",

  description:
    "Efficient operation and convenient setup, the Genie Runabout GR™-15 Lifts offer precise up and over access — with outreach capability to get virtually any job done. Genie Runabout Lifts are compact, low-weight machines that increase productivity on the job.",

  maxWorkingHeightFt: 21.39,
  maxWorkingHeightM: 6.52,

  platformCapacityKg: 227,

  machineWidthM: 0.75,
  machineLengthM: 1.35,

  powerSource: "battery operated",
},{
  id: "gr-12",
  slug: "gr-12",
  model: "GR-12",
  image: genieGR12,

  liftType: "others",
  subType: "vertical-mast-lifts",

  description:
    "Genie Runabout GR™-12 Lifts are compact, low-weight machines that increase productivity on the job. Efficient operation and convenient setup, these Genie Runabout Lifts are ideal for warehousing, stock-picking, transporting, inventory management and general maintenance.",

  maxWorkingHeightFt: 17.88,
  maxWorkingHeightM: 5.45,

  platformCapacityKg: 227,

  machineWidthM: 0.75,
  machineLengthM: 1.35,

  powerSource: "battery operated",
},
// others/xtra-capacity
{
  id: "s-85-xc",
  slug: "s-85-xc",
  model: "S-85 XC",
  image: s85XcImage,

  liftType: "others",
  subType: "xtra-capacity",

  description:
    "The Genie S-85 XC telescopic boom provides dual lift capacity and a spacious working envelope, making it ideal for heavy lifting in various applications such as construction, maintenance, and telecommunications.",

  maxWorkingHeightFt: 91.54,
  maxWorkingHeightM: 27.91,

  platformCapacityKg: 454,
  // platformCapacityNote: "restricted",

  maxHorizontalReachM: 22.71,

  machineWidthM: 2.49,
  machineLengthM: 12.37,

  powerSource: "diesel operated",
},

{
  id: "s-65-xc-and-s-65-trax",
  slug: "s-65-xc-and-s-65-trax",
  model: "S-65 XC and S-65 TraX",
  image: s65XcAndS65TraxImage,

  liftType: "others",
  subType: "xtra-capacity",

  description:
    "The Genie S-65 XC telescopic boom provides dual lift capacity and versatility for heavier lift tasks, with ample space for workers and tools onboard, making it ideal for construction, maintenance, and industrial applications.",

  maxWorkingHeightFt: 71.50,
  maxWorkingHeightM: 21.80,

  platformCapacityKg: 454,
  // platformCapacityNote: "restricted",

  maxHorizontalReachM: 16.51,

  machineLengthM: 9.73,

  powerSource: "diesel operated",
},

{
  id: "s-45-xc",
  slug: "s-45-xc",
  model: "S-45 XC",
  image: s45XcImage,

  liftType: "others",
  subType: "xtra-capacity",

  description:
    "The Genie S-45 XC telescopic boom provides dual lift capacity and versatility for heavier lift tasks on construction and industrial sites, accommodating up to three workers with room for tools and materials.",

  maxWorkingHeightFt: 51.56,
  maxWorkingHeightM: 15.72,

  platformCapacityKg: 454,
  // platformCapacityNote: "restricted",

  maxHorizontalReachM: 11.02,

  machineWidthM: 9.47,
  machineLengthM: 9.47,
  powerSource: "diesel operated",
},

{
  id: "s-40-xc-other",
  slug: "s-40-xc-other",
  model: "S-40 XC",
  image: s40XcImage,

  liftType: "others",
  subType: "xtra-capacity",

  description:
    "The Genie S-40 XC telescopic boom offers dual lift capacity and a smooth operating envelope, making it suitable for heavy lifting in various applications such as construction, bridge inspections, maintenance, and industrial tasks.",

  maxWorkingHeightFt: 46.54,
  maxWorkingHeightM: 14.19,

  platformCapacityKg: 300,
  // platformCapacityNote: "unrestricted",

  maxHorizontalReachM: 9.67,

  machineWidthM: 2.49,

  powerSource: "diesel operated",
},
];