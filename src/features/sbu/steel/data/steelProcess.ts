// import deublinLogo from "@/assets/logos/deublinLogo.png";
// import formosaLogo from "@/assets/logos/formosaLogo.png";
// import gewesLogo from "@/assets/logos/gewesLogo.png";
// import gpLogo from "@/assets/logos/gpLogo.png";
// import jaureLogo from "@/assets/logos/jaureLogo.png";
// import kobaLogo from "@/assets/logos/kobaLogo.png";
// import ltechLogo from "@/assets/logos/ltechLogo.png";
// import reinosaLogo from "@/assets/logos/reinosa.png";
// import saldotecnicaLogo from "@/assets/logos/saldotecnicaLogo.png";
// import samaLogo from "@/assets/logos/samaLogo.png";
// //green project
// import greenProjectHero from "@/assets/images/principles/greenproject/greenProjectHero.png"
// import pumaImage from "@/assets/images/principles/greenproject/pumaImage.png"
// import temaImage from "@/assets/images/principles/greenproject/temaImage.png"
// import sprayImage from "@/assets/images/principles/greenproject/sprayImage.png"
// import aursImage from "@/assets/images/principles/greenproject/aursImage.png"
// import greenProjectLogo from "@/assets/logos/gpLogo.png"
// // export type SteelProduct = {
// //   principal: {
// //     name: string;
// //     logo: any;
// //   };
// //   product: string;
// //   application: string;

// //   // Optional (we'll use later)
// //   image?: any;
// // };
// export type SteelProcessPrincipal = {
//   solutionId: string;

//   applications: string[];
// };
// export type SteelProcess = {
//   id: string;
//   title: string;
//   principals: SteelProcessPrincipal[];
// };

// export const steelProcesses: SteelProcess[] = [
// {
//   id: "raw-material-handling",

//   title: "Raw Material Handling",

//   principals: [
//     {
//       solutionId: "gewes-cardan-shafts",

//       applications: [
//         "Conveyor",
//         "Crushing & Screening",
//       ],
//     },

//     {
//       solutionId: "koba-industrial-buffers",

//       applications: [
//         "Stacker Reclaimer",
//         "Wagon Trippler",
//         ,
//       ],
//     },
//   ],
// },

//   {
//     id: "blast-furnace",
//     title: "Blast Furnace",
//     products: [
//       {
//         principal: {
//           name: "Jaure",
//           logo: jaureLogo,
//         },
//         product: "Couplings",
//         application: "Crane Hoist Application",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Koba",
//           logo: kobaLogo,
//         },
//         product: "Hydraulic Buffers",
//         application: "Crane LT / CT Application",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Formosa",
//           logo: formosaLogo,
//         },
//         product: "Gearbox",
//         application: "Cold Dust Inspection (CDI) System",
//         image: undefined,
//       },
//     ],
//   },

//   {
//     id: "steel-melting-shop",
//     title: "Steel Melting Shop (SMS)",
//     products: [
//       {
//         principal: {
//           name: "Deublin",
//           logo: deublinLogo,
//         },
//         product: "Rotary Union",
//         application:
//           "Tundish Tilting, Ladle Shroud Manipulator, Ladle Turret Pivot",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Formosa",
//           logo: formosaLogo,
//         },
//         product: "Gearbox",
//         application: "Converter Twin-Drive Gearbox",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Jaure",
//           logo: jaureLogo,
//         },
//         product: "Barrel Coupling",
//         application:
//           "Crane Hoisting, Oxygen Lancing Hoist, Converter Coupling",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Sama S.R.L.",
//           logo: samaLogo,
//         },
//         product:
//           "Ladle Furnace, Electric Arc Furnace, Ladle Car, Scrap Bucket",
//         application: "Steel Melting Process",
//         image: undefined,
//       },
//     ],
//   },

//   {
//     id: "continuous-casting",
//     title: "Continuous Casting Plant",
//     products: [
//       {
//         principal: {
//           name: "Deublin",
//           logo: deublinLogo,
//         },
//         product: "Rotary Union",
//         application:
//           "Turret Rotary Union, Tundish Tilter, Roller Table, Ladle Shroud Manipulator",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Gewes",
//           logo: gewesLogo,
//         },
//         product: "Cardan Shaft",
//         application: "Mould Oscillator, Segment Drive, WSU Drive",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "L-Tec",
//           logo: ltechLogo,
//         },
//         product: "Scarfing Machine",
//         application: "Slab, Billet & Bloom Surface Conditioning",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Saldotecnica",
//           logo: saldotecnicaLogo,
//         },
//         product: "Torch Cutting Machine",
//         application: "Slab, Billet & Bloom Cutting",
//         image: undefined,
//       },
//     {
//   id: "green-project-metal-marking-systems",
//   principal: "GREEN PROJECT",
//   title: "Metal Marking & Traceability Systems",
//   slug: "green-project-metal-marking-systems",

//   description:
//     "Advanced industrial marking and automatic traceability solutions for steel and aluminium production, engineered for reliable identification across hot and cold rolling mills, continuous casting plants and finishing lines.",

//   tags: [
//     "Steel Industry",
//     "Industrial Marking",
//     "Traceability",
//   ],

//   image: pumaImage,
//   logo: greenProjectLogo,
//   heroImage: greenProjectHero,

//   about: {
//     title: "Global Leader in Industrial Metal Marking & Traceability",

//     description:
//       "Green Project S.r.l. is a globally recognized manufacturer of industrial metal marking systems and Automatic Character Recognition (ACR) solutions for the steel and aluminium industries. Designed to withstand the demanding environments of rolling mills and continuous casting plants, Green Project technologies deliver permanent, highly readable markings that improve product traceability, quality control and production efficiency. Trusted by leading steel producers worldwide, Maco Corporation provides the complete Green Project portfolio in India with technical expertise, installation support and dependable after-sales service.",

//     highlights: [
//       "Specialized solutions for hot & cold rolled steel and aluminium",
//       "Permanent marking systems for billets, blooms, slabs, coils, bars and pipes",
//       "Automatic Character Recognition (ACR) for digital traceability",
//       "Trusted by leading global steel manufacturers and OEMs",
//     ],
//   },

//   products: [
//     {
//       id: "tema-marking-system",

//       title: "TEMA Paint & Ink Marking System",

//       image: temaImage,

//       description:
//         "High-performance paint and ink marking system for hot and cold steel products. Designed to deliver clear, durable and highly readable markings on pipes, bars, billets, slabs and rolled products, even at temperatures up to 1100°C.",

//       tags: [
//         "Paint Marking",
//         "Steel Plants",
//         "Hot Rolling",
//       ],

//       features: [
//         "Marks products up to 1100°C",
//         "Suitable for hot and cold steel applications",
//         "High readability with low maintenance",
//         "Available in MULTI, ZEUS and MONO configurations",
//         "Supports automated production lines",
//       ],
//     },

//     {
//       id: "puma-punch-marking",

//       title: "PUMA Punch Marking System",

//       image: pumaImage,

//       description:
//         "Heavy-duty punch marking system that permanently indents identification codes directly into steel products. Designed for billets, blooms, slabs, pipes, beams and structural profiles where permanent marking is essential.",

//       tags: [
//         "Punch Marking",
//         "Permanent Identification",
//         "Steel Manufacturing",
//       ],

//       features: [
//         "Permanent mechanical marking",
//         "Suitable for billets, slabs and blooms",
//         "Available in HAMMER, SPEEDY and MONO variants",
//         "Reliable operation with low maintenance",
//         "Excellent performance in harsh steel plant environments",
//       ],
//     },

//     {
//       id: "spray-metal-marking",

//       title: "SPRAY Thermal Metal Marking System",

//       image: sprayImage,

//       description:
//         "Thermal spray marking technology that applies molten metal or metal powder to create bright, durable identification marks on hot steel products. Ideal for slabs, billets, blooms and other continuous casting products.",

//       tags: [
//         "Thermal Spray",
//         "High Temperature",
//         "Metal Marking",
//       ],

//       features: [
//         "Designed for products up to 1200°C",
//         "Powder and wire spray technologies",
//         "Excellent visibility and readability",
//         "Suitable for continuous casting applications",
//         "Reliable marking before downstream processing",
//       ],
//     },

//     {
//       id: "aurs-acr-system",

//       title: "AURS Automatic Character Recognition System",

//       image: aursImage,

//       description:
//         "Industrial Automatic Character Recognition (ACR) solution for reading markings, barcodes, QR codes and Data Matrix codes on steel products, enabling complete production traceability and digital quality management.",

//       tags: [
//         "Automatic Character Recognition",
//         "Traceability",
//         "Industrial Vision",
//       ],

//       features: [
//         "Reads characters, barcodes and QR codes",
//         "Supports fixed and portable configurations",
//         "Integrates with production automation systems",
//         "High accuracy under harsh industrial conditions",
//         "Improves production tracking and quality control",
//       ],
//     },
//   ],
// },
//       {
//         principal: {
//           name: "Koba",
//           logo: kobaLogo,
//         },
//         product: "Hydraulic Buffers",
//         application:
//           "Crane LT & CT, Fixed End Stop, Dummy Bar, Transfer Car",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Sama S.R.L.",
//           logo: samaLogo,
//         },
//         product:
//           "CCM, Ladle Turret, Segment, Segment Rolls, Straightening Machine",
//         application: "Continuous Casting Process",
//         image: undefined,
//       },
//     ],
//   },

//   {
//     id: "hot-strip-mill",
//     title: "Hot Strip Mill",
//     products: [
//       {
//         principal: {
//           name: "Deublin",
//           logo: deublinLogo,
//         },
//         product: "Rotary Union",
//         application: "Furnace Roller, ATS",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Green Project",
//           logo: gpLogo,
//         },
//         product: "Coil Marking Machine",
//         application: "Hot Coil Circumference, Around Coil Eye & Inside Coil Eye",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Reinosa",
//           logo: reinosaLogo,
//         },
//         product: "Forged Backup Rolls",
//         application: "Roughing Mill & Finishing Mill",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Gewes",
//           logo: gewesLogo,
//         },
//         product: "Cardan Shaft",
//         application:
//           "Edger Drive, Roughing Stand, Wrapper Roll, Coil Shifting Table",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Jaure",
//           logo: jaureLogo,
//         },
//         product: "Barrel Coupling",
//         application:
//           "Mill Coupling, Geared Spindles, Crane Hoisting",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Formosa",
//           logo: formosaLogo,
//         },
//         product: "Gearbox",
//         application:
//           "Hot Leveller, Finishing Mill Pinion Stand, Downcoiler Drive",
//         image: undefined,
//       },
//     ],
//   },

//   {
//     id: "cold-rolling-mill",
//     title: "Cold Rolling Mill",
//     products: [
//       {
//         principal: {
//           name: "Deublin",
//           logo: deublinLogo,
//         },
//         product: "Rotary Union",
//         application: "Coiler & Uncoiler, Furnace / CGL Line",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Green Project",
//           logo: gpLogo,
//         },
//         product: "Marking Machine",
//         application:
//           "Cold Coil Circumference, Around Coil Eye & Inside Coil Eye",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Jaure",
//           logo: jaureLogo,
//         },
//         product: "Gear Spindle, Gear Coupling & Barrel Coupling",
//         application: "Mill Drive & Crane Hoist Application",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Reinosa",
//           logo: reinosaLogo,
//         },
//         product: "Forged Work / Intermediate / Backup Rolls",
//         application: "PLTCM, 6 Hi Mill, 4 Hi Mill",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Gewes",
//           logo: gewesLogo,
//         },
//         product: "Cardan Shaft",
//         application: "Pinch Roll, Roller Table Drive",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Koba",
//           logo: kobaLogo,
//         },
//         product: "Hydraulic Buffers",
//         application: "Transfer Car, Crane LT / CT",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Formosa",
//           logo: formosaLogo,
//         },
//         product: "Gearbox",
//         application: "Mill & ETR-DTR Drives",
//         image: undefined,
//       },
//     ],
//   },

//   {
//     id: "eot-cranes",
//     title: "EOT Cranes",
//     products: [
//       {
//         principal: {
//           name: "Jaure",
//           logo: jaureLogo,
//         },
//         product: "Gear Coupling & Barrel Coupling",
//         application:
//           "Crane Hoist Input & Output Drum Coupling",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Koba",
//           logo: kobaLogo,
//         },
//         product: "Hydraulic Buffers",
//         application: "Crane LT / CT Application",
//         image: undefined,
//       },
//     ],
//   },

//   {
//     id: "thin-slab-caster",
//     title: "Thin Slab Caster & Rolling Mill",
//     products: [
//       {
//         principal: {
//           name: "Deublin",
//           logo: deublinLogo,
//         },
//         product: "Rotary Union",
//         application:
//           "Turret Rotary Union, Segment, Tunnel Furnace Roller Table, ATS",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Gewes",
//           logo: gewesLogo,
//         },
//         product: "Cardan Shaft",
//         application:
//           "Mould Oscillator, Segment Drive, Mill Drive",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Saldotecnica",
//           logo: saldotecnicaLogo,
//         },
//         product: "Torch Cutting Machine",
//         application: "Slab Cutting",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Green Project",
//           logo: gpLogo,
//         },
//         product: "Marking Machine",
//         application:
//           "Cold Coil Circumference, Around Coil Eye & Inside Coil Eye",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Koba",
//           logo: kobaLogo,
//         },
//         product: "Hydraulic Buffers",
//         application:
//           "Crane LT & CT, Transfer Car, Dummy Bar",
//         image: undefined,
//       },
//       {
//         principal: {
//           name: "Sama S.R.L.",
//           logo: samaLogo,
//         },
//         product:
//           "CCM, Ladle Turret, Segment, Segment Rolls, Straightening Machine",
//         application: "Continuous Casting Process",
//         image: undefined,
//       },
//     ],
//   },
  
// ];



export const steelProcesses = [
  {
    id: "raw-material-handling",
    title: "Raw Material Handling",

    principals: [
      {
        principalId: "gewes-cardan-shafts",
        applications: [
          "Conveyor",
          "Crushing & Screening",
        ],
      },
      {
        principalId: "koba-industrial-buffers",
        applications: [
          "Stacker Reclaimer",
          "Wagon Tripper",
          "Coke Oven Battery Car Stopper",
        ],
      },
    ],
  },

  {
    id: "blast-furnace",
    title: "Blast Furnace",

    principals: [
      {
        principalId: "reinosa",
        applications: [
          "Blast Furnace Applications",
        ],
      },
      {
        principalId: "koba",
        applications: [
          "Coke Oven Battery Car Stopper",
        ],
      },
      {
        principalId: "jaure",
        applications: [
          "Crane Hoist Application",
        ],
      },
      {
        principalId: "formosa",
        applications: [
          "Cold Blast Valve",
          "Hot Blast Valve",
        ],
      },
    ],
  },

  {
    id: "steel-melting-shop",
    title: "Steel Melting Shop (SMS)",

    principals: [
        {
        principalId: "deublin",
        applications: [
          "Tundish Tilting",
          "ladle Shroud Manipulator",
          "Ladle Turret Pivot",
        ],
      },
      {
        principalId: "ltec",
        applications: [
          "Steel Plant Cutting",
          "Scrap Yard",
        ],
      },
      {
        principalId: "formosa",
        applications: [
          "Converter Valve",
          "Ladle Slide Gate Valve",
        ],
      },
      {
        principalId: "jaure",
        applications: [
          "Crane Hoist Application",
          "Converter Coupling",
        ],
      },
      {
        principalId: "saldotecnica",
        applications: [
          "Ladle Furnace Electrodes",
          "Furnace Roof Gas Seals",
        ],
      },
    ],
  },

  {
    id: "continuous-casting",
    title: "Continuous Casting Plant",

    principals: [
      {
        principalId: "deublin",
        applications: [
          "Rotary Unions",
        ],
      },
      {
        principalId: "gewes-cardan-shafts",
        applications: [
          "Rotary Unions",
        ],
      },
     
         
      {
        principalId: "l-tec",
        applications: [
          "Torch Cutting Machine",
        ],
      },
      {
        principalId: "saldotecnica",
        applications: [
          "Torch Cutting Machine",
        ],
      },
      {
        principalId: "green-project-metal-marking-systems",
        applications: [
          "Slab",
          "Billet",
          "Bloom"
        ],
      },
      
      {
        principalId: "koba",
        applications: [
          "Hydraulic Buffer",
        ],
      },
      {
        principalId: "reinosa",
        applications: [
          "Braking Systems",
        ],
      },
    ],
  },

  {
    id: "hot-strip-mill",
    title: "Hot Strip Mill",

    principals: [
      {
        principalId: "deublin",
        applications: [
          "Rotary Unions",
        ],
      },
      {
        principalId: "green-project-metal-marking-systems",
        applications: [
          "Water Filtration",
        ],
      },
        {
        principalId: "reinosa",
        applications: [
          "Braking Systems",
        ],
      },
      {
          principalId: "gewes-cardan-shafts",
        applications: [
          "Main Drive Shaft",
          "Looper Shaft",
        ],
      },
      {
        principalId: "jaure",
        applications: [
          "Mill Couplings",
        ],
      },
      {
        principalId: "formosa",
        applications: [
          "Hydraulic Valves",
        ],
      },
    ],
  },

  {
    id: "cold-rolling-mill",
    title: "Cold Rolling Mill",

    principals: [
      {
        principalId: "deublin",
        applications: [
          "Rotary Unions",
        ],
      },
      {
    principalId: "green-project-metal-marking-systems",
        applications: [
          "Water Treatment",
        ],
      },
       {
        principalId: "gewes-cardan-shafts",
        applications: [
          "Pinch Roll",
          "Roller Table Drive",
        ],
      },
      {
        principalId: "reinosa",
        applications: [
          "Braking System",
        ],
      },
      {
        principalId: "gewes",
        applications: [
          "Cardan Shaft",
        ],
      },
      {
        principalId: "koba",
        applications: [
          "Hydraulic Buffer",
        ],
      },
      {
        principalId: "miebach",
        applications: [
          "CPL",
          "PLTC",
          "CRM Cooling",
        ],
      },
      {
        principalId: "formosa",
        applications: [
          "Hydraulic Valves",
        ],
      },
    ],
  },

  {
    id: "eot-cranes",
    title: "EOT Cranes",

    principals: [
      {
        principalId: "reinosa",
        applications: [
          "Crane Brakes",
        ],
      },
      {
        principalId: "koba",
        applications: [
          "Hydraulic Buffers",
        ],
      },
    ],
  },

  {
    id: "thin-slab-caster-rolling",
    title: "Thin Slab Caster & Rolling Mill",

    principals: [
      {
        principalId: "deublin",
        applications: [
          "Turret Rotary Union",
          "Tundish Tilter",
          "ladice Shroud Manipulator",
          "ATS rotary union",
        ],
      },
      {
        principalId: "gewes",
        applications: [
          "Cardan Shaft",
        ],
      },
      {
        principalId: "greenproject",
        applications: [
          "Water Treatment",
        ],
      },
      {
        principalId: "koba",
        applications: [
          "Hydraulic Buffers",
        ],
      },
      {
        principalId: "saldotecnica",
        applications: [
          "Continuous Casting Components",
        ],
      },
    ],
  },
];