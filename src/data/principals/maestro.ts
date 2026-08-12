//maestro
import maestroHero from '@/assets/images/principles/maestro/maestroHero.png';
import maestroLogo from '@/assets/logos/maestroLogo.jpg';
import vigilanteAqsImage from '@/assets/images/principles/maestro/vigilanteAqsImage.jpg';
import plexusPowerNetImage from '@/assets/images/principles/maestro/plexusPowerNetImage.jpg';
import zephyrAqsImage from '@/assets/images/principles/maestro/zephyrAqsImage.jpg';
import maestroLinkServerImage from '@/assets/images/principles/maestro/maestroLinkServerImage.jpg';
import { Solution } from "@/shared/types/sbu";


export const maestro :Solution =  {
  id: "maestro",
  principal: "MAESTRO",
  title: " IoT & Digital Mining ",
  description:
    "Advanced Industrial IoT (IIoT) solutions that improve mine safety, productivity and operational efficiency through intelligent monitoring and digital connectivity.",

  tags: [
    "IIoT",
    "Digital Mining",
    "Smart Monitoring",
  ],

  image: maestroLinkServerImage,
  logo: maestroLogo,
  heroImage: maestroHero,
  slug: "maestro",

  about: {
    title: "Transforming Underground Mining with Industrial IoT",

    description:
      "Maestro Digital Mine develops Industrial Internet of Things (IIoT) solutions that improve worker safety, operational productivity and environmental performance in underground mining. Its intelligent digital mining technologies help reduce CAPEX and OPEX while enabling real-time monitoring, automation and communication. Trusted in more than 38 countries and deployed across 150+ mines worldwide, Maestro partners with mining companies to simplify underground automation and solve real-world operational challenges.",

    highlights: [
      "IIoT solutions deployed in 150+ mines worldwide",
      "Trusted across more than 38 countries",
      "Improves safety, productivity & energy efficiency",
      "Reduces CAPEX and OPEX through digital automation",
    ],
  },

  products: [
    {
      id: "vigilante-aqs",
      title: "Vigilante AQS™",

      image: vigilanteAqsImage,

      description:
        "Industrial air quality monitoring station with flexible integration into SCADA, PLC and HMI systems for continuous underground environmental monitoring.",

      tags: [
        "Air Quality",
        "IIoT",
        "Monitoring",
      ],

      features: [
        "SCADA, PLC & HMI compatible",
        "Supports Modbus TCP/IP, EtherNet/IP & RS485",
        "Plug-and-play deployment",
        "Real-time air quality monitoring",
        "Web-based configuration interface",
      ],
    },

    {
      id: "plexus-powernet",
      title: "Plexus PowerNet™",

      image: plexusPowerNetImage,

      description:
        "High-speed underground digital communication network delivering reliable power and data connectivity for modern mining operations.",

      tags: [
        "Networking",
        "IIoT",
        "Mining",
      ],

      features: [
        "High-speed digital communication",
        "Low latency network",
        "Integrated PoE+ power delivery",
        "Reduces fibre installation costs",
        "Easy deployment & maintenance",
      ],
    },

    {
      id: "zephyr-aqs",
      title: "Zephyr AQS™ Air Quality Station",

      image: zephyrAqsImage,

      description:
        "Compact Industrial IoT air quality monitoring station providing real-time environmental monitoring with flexible sensor integration.",

      tags: [
        "Air Quality",
        "Sensors",
        "IIoT",
      ],

      features: [
        "Compact plug-and-play design",
        "Multiple configurable sensor inputs",
        "Real-time environmental monitoring",
        "Supports industry-standard protocols",
        "Web-based configuration & diagnostics",
      ],
    },

    {
      id: "maestrolink-server",
      title: "MaestroLink™ Server",

      image: maestroLinkServerImage,

      description:
        "Centralized IIoT software platform for monitoring, diagnostics and management of Maestro underground mining devices and networks.",

      tags: [
        "Software",
        "IIoT",
        "Server",
      ],

      features: [
        "Centralized device management",
        "Remote diagnostics",
        "Real-time monitoring dashboard",
        "Supports multiple Maestro devices",
        "Industrial web-based interface",
      ],
    },
  ],
}