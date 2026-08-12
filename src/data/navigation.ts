// // export const navigation = [
// //   {
// //     label: 'Buy',
// //     sections: [
// //       {
// //         title: 'Rotary Unions & Joints',
// //         links: [
// //           'Deublin Rotary Unions',
// //           'Rotary Joints for Paper',
// //           'High Pressure Unions',
// //           'Multi-Pass Unions',
// //         ],
// //       },
// //       {
// //         title: 'Driveline & Power Transmission',
// //         links: [
// //           'Jaure Cardan Shafts',
// //           'Gewes Flexible Couplings',
// //           'KOBA Brakes & Clutches',
// //           'Gear Couplings',
// //         ],
// //       },
// //       {
// //         title: 'Fire Suppression',
// //         links: [
// //           'Ansul Restaurant Systems',
// //           'Industrial Fixed Systems',
// //           'Vehicle Fire Suppression',
// //           'Mining Fire Systems',
// //         ],
// //       },
// //       {
// //         title: 'Industrial Saw Blades',
// //         links: [
// //           'Hotsaw Circular Blades',
// //           'Friction Saw Blades',
// //           'HSS Saw Blades',
// //           'Segmental TCT Blades',
// //         ],
// //       },
// //     ],
// //   },

// //   {
// //     label: 'Rent',
// //     sections: [
// //       {
// //         title: 'Aerial Work Platforms',
// //         links: [
// //           'Boom Lifts',
// //           'Scissor Lifts',
// //           'Vertical Mast Lifts',
// //           'Telehandlers',
// //         ],
// //       },
// //       {
// //         title: 'Ground Protection',
// //         links: [
// //           'HDPE Composite Mats',
// //           'Swamp Mats',
// //           'Timber Mats',
// //           'Crane Mats',
// //         ],
// //       },
// //       {
// //         title: 'Vacuworx',
// //         links: ['Vacuum Lifting Systems', 'Pipe Handling', 'Slab Lifters'],
// //       },
// //       {
// //         title: 'Oil & Gas Equipment',
// //         links: [
// //           'Rig Management Services',
// //           'Drilling Equipment',
// //           'Well Services',
// //         ],
// //       },
// //     ],
// //   },

// //   {
// //     label: 'Services',
// //     sections: [
// //       {
// //         title: 'EPC & Projects',
// //         links: ['Refinery Services', 'Turnkey Projects', 'Plant Maintenance'],
// //       },
// //       {
// //         title: 'Engineering Support',
// //         links: [
// //           'Application Engineering',
// //           'Technical Consultancy',
// //           'Spare Parts Supply',
// //         ],
// //       },
// //       {
// //         title: 'Blade Services',
// //         links: [
// //           'Blade Repair & Re-tip',
// //           'Blade Grinding',
// //           'Custom Blade Manufacturing',
// //         ],
// //       },
// //       {
// //         title: 'Training & Safety',
// //         links: [
// //           'AWP Operator Training',
// //           'Fire Safety Training',
// //           'IPAF Certification',
// //         ],
// //       },
// //     ],
// //   },

// //   {
// //     label: 'About',
// //     sections: [],
// //   },

// //   {
// //     label: 'Contact',
// //     sections: [],
// //   },
// // ];
// ////////////////////////////////////////////////////////////////
// // import { productCategories } from "./productSolutions";

// // const sbuSections = productCategories
// //   .filter((category) => category.id !== "all")
// //   .map((category) => ({
// //     title: category.name,
// //     href: category.href,
// //     links: category.solutions.map((solution) => solution.title),
// //   }));

// // export const navigation = [{
// //     label: "Home",
// //     sections: [],
// //     href: "/",
// //   },
// //   {
// //     label: "Solution",
// //     sections: sbuSections,
// //   },

// //   { label: 'Services', sections: [ { title: 'EPC & Projects', links: ['Refinery Services', 'Turnkey Projects', 'Plant Maintenance'], }, { title: 'Engineering Support', links: [ 'Application Engineering', 'Technical Consultancy', 'Spare Parts Supply', ], }, { title: 'Blade Services', links: [ 'Blade Repair & Re-tip', 'Blade Grinding', 'Custom Blade Manufacturing', ], }, { title: 'Training & Safety', links: [ 'AWP Operator Training', 'Fire Safety Training', 'IPAF Certification', ], }, ], },

// //   {
// //     label: "About",
// //     sections: [],
// //   },

// //   {
// //     label: "Contact",
// //     sections: [],
// //   },
// // ];



// import { productCategories } from "./productSolutions";

// export const navigation = [
//   ...productCategories
//     .filter((cat) => cat.id !== "all")
//     .map((cat) => ({
//       label: cat.name,
//       href: cat.href,
//       sections: [
//         {
//           title: cat.name,
//           href: cat.href,
//           links: cat.solutions.map((s) => s.title),
//         },
//       ],
//     })),
//   {
//     label: "About",
//     href: "/about",
//     sections: [],
//   },
// ];
import { miningSolutions } from '@/features/sbu/mining/data/solution';
import { accessSolutions } from '@/features/sbu/access/data/solution';
import { dtSolutions } from '@/features/sbu/D&T/data/solutions';
import { oilGasSolutions } from '@/features/sbu/oilandgas/data/solution';
import { railwaySolutions } from '@/features/sbu/railways/data/solutions';
import { steelSolutions } from '@/features/sbu/steel/data/solutions';

export const navigation = [
  {
    label: steelSolutions.name,
    href: steelSolutions.href,
    sections: [
      {
        title: steelSolutions.name,
        href: steelSolutions.href,
        links: steelSolutions.solutions.map((solution) => ({
          title: solution.title,
          href: `/principals/${solution.slug}`,
        })),
      },
    ],
  },

  {
    label: dtSolutions.name,
    href: dtSolutions.href,
    sections: [
      {
        title: dtSolutions.name,
        href: dtSolutions.href,
        links: dtSolutions.solutions.map((solution) => ({
          title: solution.title,
          href: `/principals/${solution.slug}`,
        })),
      },
    ],
  },

  {
    label: miningSolutions.name,
    href: miningSolutions.href,
    sections: [
      {
        title: miningSolutions.name,
        href: miningSolutions.href,
        links: miningSolutions.solutions.map((solution) => ({
          title: solution.title,
          href: `/principals/${solution.slug}`,
        })),
      },
    ],
  },

  {
    label: oilGasSolutions.name,
    href: oilGasSolutions.href,
    sections: [
      {
        title: oilGasSolutions.name,
        href: oilGasSolutions.href,
        links: oilGasSolutions.solutions.map((solution) => ({
          title: solution.title,
          href: `/principals/${solution.slug}`,
        })),
      },
    ],
  },

  {
    label: accessSolutions.name,
    href: accessSolutions.href,
    sections: [
      {
        title: accessSolutions.name,
        href: accessSolutions.href,
        links: accessSolutions.solutions.map((solution) => ({
          title: solution.title,
          href: `/principals/${solution.slug}`,
        })),
      },
    ],
  },

  {
    label: railwaySolutions.name,
    href: railwaySolutions.href,
    sections: [
      {
        title: railwaySolutions.name,
        href: railwaySolutions.href,
        links: railwaySolutions.solutions.map((solution) => ({
          title: solution.title,
          href: `/principals/${solution.slug}`,
        })),
      },
    ],
  },

  {
    label: 'About',
    href: '/about',
    sections: [],
  },
];