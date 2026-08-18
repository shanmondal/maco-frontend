
// import deublinProduct from '@/assets/images/products/drives-transmission/deublin-card.png';
// import eatonProduct from '@/assets/images/products/drives-transmission/eaton-card.png';
// import jaureProduct from '@/assets/images/products/drives-transmission/jaure-card.png';
// import gewesProduct from '@/assets/images/products/drives-transmission/gewes-card.png';

import { deublin } from "@/data/principals/deublin";
import { eaton } from "@/data/principals/eaton";
import { formosa } from "@/data/principals/formosa";
import { gewes } from "@/data/principals/gewes";
import { ikeuchi } from "@/data/principals/ikeuchi";
import { jaure } from "@/data/principals/jaure";
import { koba } from "@/data/principals/koba";
import { SBU } from "@/shared/types/sbu";

// import kobaProduct from '@/assets/images/products/drives-transmission/koba-card.png';
// import ikeuchiProduct from '@/assets/images/products/drives-transmission/ikeuchi-card.png';
// // Logos
// import deublinLogo from '@/assets/images/products/drives-transmission/logos/deublin-logo.png';
// import eatonLogo from '@/assets/images/products/drives-transmission/logos/eaton-logo.png';
// import jaureLogo from '@/assets/images/products/drives-transmission/logos/jaure-logo.png';
// import gewesLogo from '@/assets/images/products/drives-transmission/logos/gewes-logo.png';
// import formosaLogo from '@/assets/images/products/drives-transmission/logos/formosa-logo.png';
// import kobaLogo from '@/assets/images/products/drives-transmission/logos/koba-logo.png';
// import ikeuchiLogo from '@/assets/images/products/drives-transmission/logos/ikeuchi-logo.jpg';
// import { SBU } from '@/shared/types/sbu';



// export const dtSolutions:SBU =  {
//     id: 'drives-transmission',
//     name: 'Drives & Transmission',
// href: "/sbu/drives-transmission",
//     solutions: [
//       {id: 'deublin-rotary-unions',
//         principal: 'DEUBLIN',
//         title: 'Rotary Unions',
//         description:
//           'Rotary unions for reliable transfer of water, steam, air and hydraulic fluids in rotating equipment.',
//         tags: ['Water', 'Steam', 'Hydraulic Oil'],
//         image: deublinProduct,
//         logo: deublinLogo,
//         slug: 'deublin-rotary-unions',
//       },

//       {
//         id: 'jaure-couplings',
//         principal: 'JAURE',
//         title: 'Industrial Couplings',
//         description:
//           'High-performance couplings designed for torque transmission, alignment compensation and heavy-duty operation.',
//         tags: ['Reliable', 'Flexible', 'Heavy Duty'],
//         image: jaureProduct,
//         logo: jaureLogo,
//         slug: 'jaure-couplings',
//       },

//       {
//         id: 'gewes-cardan-shafts',
//         principal: 'GEWES',
//         title: 'Cardan Shafts',
//         description:
//           'Precision-engineered cardan shafts for demanding steel, mining and industrial drive applications.',
//         tags: ['High Torque', 'Heavy Duty'],
//         image: gewesProduct,
//         logo: gewesLogo,
//         slug: 'gewes-cardan-shafts',
//       },

//       {
//         id: 'eaton-airflex-clutches-brakes',
//         principal: 'EATON AIRFLEX',
//         title: 'Industrial Clutches & Brakes',
//         description:
//           'Air-actuated clutch and brake systems delivering dependable torque control for critical machinery.',
//         tags: ['Torque Control', 'Reliable'],
//         image: eatonProduct,
//         logo: eatonLogo,
//         slug: 'eaton-airflex-clutches-brakes',
//       },

//       {
//         id: 'koba-buffers',
//         principal: 'KOBA',
//         title: 'Shock Absorbers & Buffers',
//         description:
//           'Advanced shock absorption systems that reduce vibration, impact loads and machine wear.',
//         tags: ['Safety', 'Vibration Control'],
//         image: kobaProduct,
//         logo: kobaLogo,
//         slug: 'koba-buffers',
//       },

//       {
//         id: 'ikeuchi-spray-nozzles',
//         principal: 'IKEUCHI',
//         title: 'Industrial Spray Nozzles',
//         description:
//           'Precision spray solutions for cooling, humidification, cleaning and dust suppression applications.',
//         tags: ['Cooling', 'Cleaning'],
//         image: ikeuchiProduct,
//         logo: ikeuchiLogo,
//         slug: 'ikeuchi-spray-nozzles',
//       },
//     ],
//   }

export const dtSolutions: SBU = {
  id: 'drives-transmission',
  name: 'Drives Transmission',
  href: '/sbu/drives-transmission',

  solutions: [deublin, 
    // eaton,
     jaure, gewes, formosa, koba,ikeuchi],
};