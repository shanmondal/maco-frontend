import { Solution } from "@/shared/types/sbu";
// schlatter
import schlatterImg from "@/assets/images/principles/schlatter/schlatter.jpg";
import schlatterLogo from"@/assets/logos/schlatterLogo.svg"
import schlatterHero from "@/assets/images/principles/schlatter/schlatterHero.png"
import flashButtWeldingMachineImage from "@/assets/images/principles/schlatter/flashButtWeldingMachineImage.png"

export const schlatter : Solution = {
  id: "schlatter-flash-butt-welding-machines",
  principal: "SCHLATTER",
  title: "Flash Butt Welding Machines",
  slug: "schlatter-flash-butt-welding-machines",

  description:
    "Industry-leading flash butt welding systems engineered for railway track construction, maintenance and high-precision rail welding applications.",

  tags: [
    "Railways",
    "Flash Butt Welding",
    "Track Construction",
  ],

  image: schlatterImg,
  logo: schlatterLogo,
  heroImage: schlatterHero,

  about: {
    title: "Global Leader in Flash Butt Welding Technology",

    description:
      "Schlatter Group is a globally recognized leader in resistance welding and flash butt welding technology, serving the railway industry for more than a century. With expertise spanning welding technology, mechatronics and system engineering, Schlatter delivers high-precision rail welding solutions that improve productivity, reliability and long-term track performance. As an authorized partner, Maco provides advanced Schlatter railway welding solutions backed by technical expertise and comprehensive customer support.",

    highlights: [
      "Over 100 years of engineering excellence",
      "World leader in flash butt welding technology",
      "High-precision solutions for railway track construction",
      "Expertise in welding, mechatronics & system engineering",
    ],
  },

products: [
  {
    id: "flash-butt-welding-machines",

    title:
      "Mobile & Stationary Flash Butt Welding Machines",

    image: flashButtWeldingMachineImage,

    description:
      "High-precision flash butt welding systems for railway track construction, maintenance and turnout manufacturing. Designed for both mobile field operations and stationary welding plants, Schlatter machines deliver reliable, high-quality rail welds with exceptional alignment accuracy.",

    tags: [
      "Railways",
      "Flash Butt Welding",
      "Track Construction",
    ],

    features: [
      "Mobile and stationary rail welding solutions",
      "Suitable for long rail and turnout welding",
      "Precise lateral and vertical rail alignment",
      "Independent clamping system for secure welding",
      "Integrated deburring for high-quality weld finish",
    ],
  },
],
}