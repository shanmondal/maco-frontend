// export const navigation = [
//   {
//     label: 'Buy',
//     sections: [
//       {
//         title: 'Rotary Unions & Joints',
//         links: [
//           'Deublin Rotary Unions',
//           'Rotary Joints for Paper',
//           'High Pressure Unions',
//           'Multi-Pass Unions',
//         ],
//       },
//       {
//         title: 'Driveline & Power Transmission',
//         links: [
//           'Jaure Cardan Shafts',
//           'Gewes Flexible Couplings',
//           'KOBA Brakes & Clutches',
//           'Gear Couplings',
//         ],
//       },
//       {
//         title: 'Fire Suppression',
//         links: [
//           'Ansul Restaurant Systems',
//           'Industrial Fixed Systems',
//           'Vehicle Fire Suppression',
//           'Mining Fire Systems',
//         ],
//       },
//       {
//         title: 'Industrial Saw Blades',
//         links: [
//           'Hotsaw Circular Blades',
//           'Friction Saw Blades',
//           'HSS Saw Blades',
//           'Segmental TCT Blades',
//         ],
//       },
//     ],
//   },

//   {
//     label: 'Rent',
//     sections: [
//       {
//         title: 'Aerial Work Platforms',
//         links: [
//           'Boom Lifts',
//           'Scissor Lifts',
//           'Vertical Mast Lifts',
//           'Telehandlers',
//         ],
//       },
//       {
//         title: 'Ground Protection',
//         links: [
//           'HDPE Composite Mats',
//           'Swamp Mats',
//           'Timber Mats',
//           'Crane Mats',
//         ],
//       },
//       {
//         title: 'Vacuworx',
//         links: ['Vacuum Lifting Systems', 'Pipe Handling', 'Slab Lifters'],
//       },
//       {
//         title: 'Oil & Gas Equipment',
//         links: [
//           'Rig Management Services',
//           'Drilling Equipment',
//           'Well Services',
//         ],
//       },
//     ],
//   },

//   {
//     label: 'Services',
//     sections: [
//       {
//         title: 'EPC & Projects',
//         links: ['Refinery Services', 'Turnkey Projects', 'Plant Maintenance'],
//       },
//       {
//         title: 'Engineering Support',
//         links: [
//           'Application Engineering',
//           'Technical Consultancy',
//           'Spare Parts Supply',
//         ],
//       },
//       {
//         title: 'Blade Services',
//         links: [
//           'Blade Repair & Re-tip',
//           'Blade Grinding',
//           'Custom Blade Manufacturing',
//         ],
//       },
//       {
//         title: 'Training & Safety',
//         links: [
//           'AWP Operator Training',
//           'Fire Safety Training',
//           'IPAF Certification',
//         ],
//       },
//     ],
//   },

//   {
//     label: 'About',
//     sections: [],
//   },

//   {
//     label: 'Contact',
//     sections: [],
//   },
// ];

import { productCategories } from "./productSolutions";

const sbuSections = productCategories
  .filter((category) => category.id !== "all")
  .map((category) => ({
    title: category.name,
    href: category.href,
    links: category.solutions.map((solution) => solution.title),
  }));

export const navigation = [{
    label: "Home",
    sections: [],
    href: "/",
  },
  {
    label: "Solution",
    sections: sbuSections,
  },

  { label: 'Services', sections: [ { title: 'EPC & Projects', links: ['Refinery Services', 'Turnkey Projects', 'Plant Maintenance'], }, { title: 'Engineering Support', links: [ 'Application Engineering', 'Technical Consultancy', 'Spare Parts Supply', ], }, { title: 'Blade Services', links: [ 'Blade Repair & Re-tip', 'Blade Grinding', 'Custom Blade Manufacturing', ], }, { title: 'Training & Safety', links: [ 'AWP Operator Training', 'Fire Safety Training', 'IPAF Certification', ], }, ], },

  {
    label: "About",
    sections: [],
  },

  {
    label: "Contact",
    sections: [],
  },
];

