import { Solution } from "@/shared/types/sbu";

//green project
import greenProjectHero from "@/assets/images/principles/greenproject/greenProjectHero.png"
import pumaImage from "@/assets/images/principles/greenproject/pumaImage.png"
import temaImage from "@/assets/images/principles/greenproject/temaImage.png"
import sprayImage from "@/assets/images/principles/greenproject/sprayImage.png"
import aursImage from "@/assets/images/principles/greenproject/aursImage.png"
import greenProjectLogo from "@/assets/logos/gpLogo.png"

export const greenproject:Solution =   {
  id: "green-project-metal-marking-systems",
  principal: "GREEN PROJECT",
  title: "Metal Marking & Traceability Systems",
  slug: "green-project-metal-marking-systems",

  description:
    "Advanced industrial marking and automatic traceability solutions for steel and aluminium production, engineered for reliable identification across hot and cold rolling mills, continuous casting plants and finishing lines.",

  tags: [
    "Steel Industry",
    "Industrial Marking",
    "Traceability",
  ],

  image: pumaImage,
  logo: greenProjectLogo,
  heroImage: greenProjectHero,

  about: {
    title: "Global Leader in Industrial Metal Marking & Traceability",

    description:
      "Green Project S.r.l. is a globally recognized manufacturer of industrial metal marking systems and Automatic Character Recognition (ACR) solutions for the steel and aluminium industries. Designed to withstand the demanding environments of rolling mills and continuous casting plants, Green Project technologies deliver permanent, highly readable markings that improve product traceability, quality control and production efficiency. Trusted by leading steel producers worldwide, Maco Corporation provides the complete Green Project portfolio in India with technical expertise, installation support and dependable after-sales service.",

    highlights: [
      "Specialized solutions for hot & cold rolled steel and aluminium",
      "Permanent marking systems for billets, blooms, slabs, coils, bars and pipes",
      "Automatic Character Recognition (ACR) for digital traceability",
      "Trusted by leading global steel manufacturers and OEMs",
    ],
  },

  products: [
    {
      id: "tema-marking-system",

      title: "TEMA Paint & Ink Marking System",

      image: temaImage,

      description:
        "High-performance paint and ink marking system for hot and cold steel products. Designed to deliver clear, durable and highly readable markings on pipes, bars, billets, slabs and rolled products, even at temperatures up to 1100°C.",

      tags: [
        "Paint Marking",
        "Steel Plants",
        "Hot Rolling",
      ],

      features: [
        "Marks products up to 1100°C",
        "Suitable for hot and cold steel applications",
        "High readability with low maintenance",
        "Available in MULTI, ZEUS and MONO configurations",
        "Supports automated production lines",
      ],
    },

    {
      id: "puma-punch-marking",

      title: "PUMA Punch Marking System",

      image: pumaImage,

      description:
        "Heavy-duty punch marking system that permanently indents identification codes directly into steel products. Designed for billets, blooms, slabs, pipes, beams and structural profiles where permanent marking is essential.",

      tags: [
        "Punch Marking",
        "Permanent Identification",
        "Steel Manufacturing",
      ],

      features: [
        "Permanent mechanical marking",
        "Suitable for billets, slabs and blooms",
        "Available in HAMMER, SPEEDY and MONO variants",
        "Reliable operation with low maintenance",
        "Excellent performance in harsh steel plant environments",
      ],
    },

    {
      id: "spray-metal-marking",

      title: "SPRAY Thermal Metal Marking System",

      image: sprayImage,

      description:
        "Thermal spray marking technology that applies molten metal or metal powder to create bright, durable identification marks on hot steel products. Ideal for slabs, billets, blooms and other continuous casting products.",

      tags: [
        "Thermal Spray",
        "High Temperature",
        "Metal Marking",
      ],

      features: [
        "Designed for products up to 1200°C",
        "Powder and wire spray technologies",
        "Excellent visibility and readability",
        "Suitable for continuous casting applications",
        "Reliable marking before downstream processing",
      ],
    },

    {
      id: "aurs-acr-system",

      title: "AURS Automatic Character Recognition System",

      image: aursImage,

      description:
        "Industrial Automatic Character Recognition (ACR) solution for reading markings, barcodes, QR codes and Data Matrix codes on steel products, enabling complete production traceability and digital quality management.",

      tags: [
        "Automatic Character Recognition",
        "Traceability",
        "Industrial Vision",
      ],

      features: [
        "Reads characters, barcodes and QR codes",
        "Supports fixed and portable configurations",
        "Integrates with production automation systems",
        "High accuracy under harsh industrial conditions",
        "Improves production tracking and quality control",
      ],
    },
  ],
}