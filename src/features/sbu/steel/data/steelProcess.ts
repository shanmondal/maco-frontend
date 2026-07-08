import deublinLogo from "@/assets/logos/deublinLogo.png";
import formosaLogo from "@/assets/logos/formosaLogo.png";
import gewesLogo from "@/assets/logos/gewesLogo.png";
import gpLogo from "@/assets/logos/gpLogo.png";
import jaureLogo from "@/assets/logos/jaureLogo.png";
import kobaLogo from "@/assets/logos/kobaLogo.png";
import ltechLogo from "@/assets/logos/ltechLogo.png";
import reinosaLogo from "@/assets/logos/reinosa.png";
import saldotecnicaLogo from "@/assets/logos/saldotecnicaLogo.png";
import samaLogo from "@/assets/logos/samaLogo.png";

export type SteelProduct = {
  principal: {
    name: string;
    logo: any;
  };
  product: string;
  application: string;

  // Optional (we'll use later)
  image?: any;
};

export type SteelProcess = {
  id: string;
  title: string;
  products: SteelProduct[];
};

export const steelProcesses: SteelProcess[] = [
  {
    id: "raw-material-handling",
    title: "Raw Material Handling",
    products: [
      {
        principal: {
          name: "Gewes",
          logo: gewesLogo,
        },
        product: "Cardan Shaft",
        application: "Conveyor, Crushing & Screening",
        image: undefined,
      },
      {
        principal: {
          name: "Koba",
          logo: kobaLogo,
        },
        product: "Hydraulic Buffers",
        application:
          "Stacker Reclaimer, Wagon Tripler, Coke Oven Battery Car Stopper",
        image: undefined,
      },
    ],
  },

  {
    id: "blast-furnace",
    title: "Blast Furnace",
    products: [
      {
        principal: {
          name: "Jaure",
          logo: jaureLogo,
        },
        product: "Couplings",
        application: "Crane Hoist Application",
        image: undefined,
      },
      {
        principal: {
          name: "Koba",
          logo: kobaLogo,
        },
        product: "Hydraulic Buffers",
        application: "Crane LT / CT Application",
        image: undefined,
      },
      {
        principal: {
          name: "Formosa",
          logo: formosaLogo,
        },
        product: "Gearbox",
        application: "Cold Dust Inspection (CDI) System",
        image: undefined,
      },
    ],
  },

  {
    id: "steel-melting-shop",
    title: "Steel Melting Shop (SMS)",
    products: [
      {
        principal: {
          name: "Deublin",
          logo: deublinLogo,
        },
        product: "Rotary Union",
        application:
          "Tundish Tilting, Ladle Shroud Manipulator, Ladle Turret Pivot",
        image: undefined,
      },
      {
        principal: {
          name: "Formosa",
          logo: formosaLogo,
        },
        product: "Gearbox",
        application: "Converter Twin-Drive Gearbox",
        image: undefined,
      },
      {
        principal: {
          name: "Jaure",
          logo: jaureLogo,
        },
        product: "Barrel Coupling",
        application:
          "Crane Hoisting, Oxygen Lancing Hoist, Converter Coupling",
        image: undefined,
      },
      {
        principal: {
          name: "Sama S.R.L.",
          logo: samaLogo,
        },
        product:
          "Ladle Furnace, Electric Arc Furnace, Ladle Car, Scrap Bucket",
        application: "Steel Melting Process",
        image: undefined,
      },
    ],
  },

  {
    id: "continuous-casting",
    title: "Continuous Casting Plant",
    products: [
      {
        principal: {
          name: "Deublin",
          logo: deublinLogo,
        },
        product: "Rotary Union",
        application:
          "Turret Rotary Union, Tundish Tilter, Roller Table, Ladle Shroud Manipulator",
        image: undefined,
      },
      {
        principal: {
          name: "Gewes",
          logo: gewesLogo,
        },
        product: "Cardan Shaft",
        application: "Mould Oscillator, Segment Drive, WSU Drive",
        image: undefined,
      },
      {
        principal: {
          name: "L-Tec",
          logo: ltechLogo,
        },
        product: "Scarfing Machine",
        application: "Slab, Billet & Bloom Surface Conditioning",
        image: undefined,
      },
      {
        principal: {
          name: "Saldotecnica",
          logo: saldotecnicaLogo,
        },
        product: "Torch Cutting Machine",
        application: "Slab, Billet & Bloom Cutting",
        image: undefined,
      },
      {
        principal: {
          name: "Green Project",
          logo: gpLogo,
        },
        product: "Marking Machine",
        application: "Slab, Billet & Bloom Marking",
        image: undefined,
      },
      {
        principal: {
          name: "Koba",
          logo: kobaLogo,
        },
        product: "Hydraulic Buffers",
        application:
          "Crane LT & CT, Fixed End Stop, Dummy Bar, Transfer Car",
        image: undefined,
      },
      {
        principal: {
          name: "Sama S.R.L.",
          logo: samaLogo,
        },
        product:
          "CCM, Ladle Turret, Segment, Segment Rolls, Straightening Machine",
        application: "Continuous Casting Process",
        image: undefined,
      },
    ],
  },

  {
    id: "hot-strip-mill",
    title: "Hot Strip Mill",
    products: [
      {
        principal: {
          name: "Deublin",
          logo: deublinLogo,
        },
        product: "Rotary Union",
        application: "Furnace Roller, ATS",
        image: undefined,
      },
      {
        principal: {
          name: "Green Project",
          logo: gpLogo,
        },
        product: "Coil Marking Machine",
        application: "Hot Coil Circumference, Around Coil Eye & Inside Coil Eye",
        image: undefined,
      },
      {
        principal: {
          name: "Reinosa",
          logo: reinosaLogo,
        },
        product: "Forged Backup Rolls",
        application: "Roughing Mill & Finishing Mill",
        image: undefined,
      },
      {
        principal: {
          name: "Gewes",
          logo: gewesLogo,
        },
        product: "Cardan Shaft",
        application:
          "Edger Drive, Roughing Stand, Wrapper Roll, Coil Shifting Table",
        image: undefined,
      },
      {
        principal: {
          name: "Jaure",
          logo: jaureLogo,
        },
        product: "Barrel Coupling",
        application:
          "Mill Coupling, Geared Spindles, Crane Hoisting",
        image: undefined,
      },
      {
        principal: {
          name: "Formosa",
          logo: formosaLogo,
        },
        product: "Gearbox",
        application:
          "Hot Leveller, Finishing Mill Pinion Stand, Downcoiler Drive",
        image: undefined,
      },
    ],
  },

  {
    id: "cold-rolling-mill",
    title: "Cold Rolling Mill",
    products: [
      {
        principal: {
          name: "Deublin",
          logo: deublinLogo,
        },
        product: "Rotary Union",
        application: "Coiler & Uncoiler, Furnace / CGL Line",
        image: undefined,
      },
      {
        principal: {
          name: "Green Project",
          logo: gpLogo,
        },
        product: "Marking Machine",
        application:
          "Cold Coil Circumference, Around Coil Eye & Inside Coil Eye",
        image: undefined,
      },
      {
        principal: {
          name: "Jaure",
          logo: jaureLogo,
        },
        product: "Gear Spindle, Gear Coupling & Barrel Coupling",
        application: "Mill Drive & Crane Hoist Application",
        image: undefined,
      },
      {
        principal: {
          name: "Reinosa",
          logo: reinosaLogo,
        },
        product: "Forged Work / Intermediate / Backup Rolls",
        application: "PLTCM, 6 Hi Mill, 4 Hi Mill",
        image: undefined,
      },
      {
        principal: {
          name: "Gewes",
          logo: gewesLogo,
        },
        product: "Cardan Shaft",
        application: "Pinch Roll, Roller Table Drive",
        image: undefined,
      },
      {
        principal: {
          name: "Koba",
          logo: kobaLogo,
        },
        product: "Hydraulic Buffers",
        application: "Transfer Car, Crane LT / CT",
        image: undefined,
      },
      {
        principal: {
          name: "Formosa",
          logo: formosaLogo,
        },
        product: "Gearbox",
        application: "Mill & ETR-DTR Drives",
        image: undefined,
      },
    ],
  },

  {
    id: "eot-cranes",
    title: "EOT Cranes",
    products: [
      {
        principal: {
          name: "Jaure",
          logo: jaureLogo,
        },
        product: "Gear Coupling & Barrel Coupling",
        application:
          "Crane Hoist Input & Output Drum Coupling",
        image: undefined,
      },
      {
        principal: {
          name: "Koba",
          logo: kobaLogo,
        },
        product: "Hydraulic Buffers",
        application: "Crane LT / CT Application",
        image: undefined,
      },
    ],
  },

  {
    id: "thin-slab-caster",
    title: "Thin Slab Caster & Rolling Mill",
    products: [
      {
        principal: {
          name: "Deublin",
          logo: deublinLogo,
        },
        product: "Rotary Union",
        application:
          "Turret Rotary Union, Segment, Tunnel Furnace Roller Table, ATS",
        image: undefined,
      },
      {
        principal: {
          name: "Gewes",
          logo: gewesLogo,
        },
        product: "Cardan Shaft",
        application:
          "Mould Oscillator, Segment Drive, Mill Drive",
        image: undefined,
      },
      {
        principal: {
          name: "Saldotecnica",
          logo: saldotecnicaLogo,
        },
        product: "Torch Cutting Machine",
        application: "Slab Cutting",
        image: undefined,
      },
      {
        principal: {
          name: "Green Project",
          logo: gpLogo,
        },
        product: "Marking Machine",
        application:
          "Cold Coil Circumference, Around Coil Eye & Inside Coil Eye",
        image: undefined,
      },
      {
        principal: {
          name: "Koba",
          logo: kobaLogo,
        },
        product: "Hydraulic Buffers",
        application:
          "Crane LT & CT, Transfer Car, Dummy Bar",
        image: undefined,
      },
      {
        principal: {
          name: "Sama S.R.L.",
          logo: samaLogo,
        },
        product:
          "CCM, Ladle Turret, Segment, Segment Rolls, Straightening Machine",
        application: "Continuous Casting Process",
        image: undefined,
      },
    ],
  },
  
];