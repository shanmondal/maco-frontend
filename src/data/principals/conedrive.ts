import coneDriveSeriesHPImage from '@/assets/images/principles/conedrive/series-hp.png';
import coneDriveSeriesHPAImage from '@/assets/images/principles/conedrive/series-hpa.png';
import coneDriveSeriesFImage from '@/assets/images/principles/conedrive/series-f-stainless.png';
import coneDriveSeriesBImage from '@/assets/images/principles/conedrive/series-b.png';
import coneDriveDuoDriveImage from '@/assets/images/principles/conedrive/duo-drive.png';
import coneDriveWormGearSetsImage from '@/assets/images/principles/conedrive/double-enveloping-worm-gear-sets.png';

import coneDriveLogo from '@/assets/logos/coneDriveLogo.png';
import coneDriveHero from '@/assets/images/principles/conedrive/cone-drive-hero.png';

import { Solution } from '@/shared/types/sbu';

export const conedrive: Solution = {
  id: 'conedrive',
  principal: 'CONE DRIVE',

  title: 'Premium Gearbox & Power Transmission Solutions',

  description:
    'High-performance worm gear drives, speed reducers and power transmission solutions engineered for applications requiring high torque, precision and reliable operation.',

  tags: [
    'Gear Drives',
    'Speed Reducers',
    'Power Transmission',
  ],

  image: coneDriveSeriesHPImage,
  logo: coneDriveLogo,
  heroImage: coneDriveHero,
  slug: 'conedrive',

  about: {
    title: 'Premium Gearbox Solutions for Demanding Industrial Applications',

    description:
      'Cone Drive Gearing Solutions, Michigan, USA, is an industry leader in motion control and industrial power transmission solutions. The company specializes in high-torque and precision gearbox solutions designed in compact packages for demanding applications. Cone Drive is also recognized as a world leader in double-enveloping worm gear technology, with solutions used across industries including steel, metals, mining, defense, oil and gas, food packaging and processing, pulp and paper, plastics and entertainment.',

    highlights: [
      'World leader in double-enveloping worm gear technology',
      'High-torque and precision power transmission solutions',
      'Compact designs for demanding applications',
      'Solutions for steel, mining, oil & gas and process industries',
    ],
  },

  products: [
    {
      id: 'series-hp',
      title: 'Series HP',

      image: coneDriveSeriesHPImage,

      description:
        'Cone Drive Series HP speed reducers are engineered for applications requiring extremely high torque and precision. Their compact design provides high shock resistance and endurance for heavy starting and stopping loads.',

      tags: [
        'High Torque',
        'Speed Reducer',
        'Industrial',
      ],

      features: [
        'Sizes from 1.5 to 28 inch center distance',
        'Single, double and triple reduction stages',
        'Output torque up to 2,900,000 in. lb',
        'Gear ratios from 5:1 to 343,000:1',
        'Solid shaft and NEMA input options',
        'Standard, low and zero backlash options',
      ],
    },

    {
      id: 'series-hpa',
      title: 'Series HPA',

      image: coneDriveSeriesHPAImage,

      description:
        'Cone Drive Series HPA reducers combine the performance of double-enveloping worm gearing with a universal housing, making them suitable for processing, material handling and general industrial applications.',

      tags: [
        'Worm Gearing',
        'High Performance',
        'Industrial',
      ],

      features: [
        'Sizes from 100 to 200 mm center distance',
        'Single reduction stage',
        'Output torque up to 129,000 in. lb',
        'Gear ratios from 5.11:1 to 70:1',
        'Solid shaft and NEMA input options',
        'Universal housing, dedicated mounting and output flange options',
      ],
    },

    {
      id: 'series-f-stainless',
      title: 'Series F Stainless',

      image: coneDriveSeriesFImage,

      description:
        'Cone Drive Series F Stainless drives are designed for sterile manufacturing environments, with smooth curved surfaces for easy cleaning and protection against contaminant ingress. They are suited to food processing and pharmaceutical applications.',

      tags: [
        'Stainless Steel',
        'Food Processing',
        'Pharmaceutical',
      ],

      features: [
        'Stainless design for hygienic applications',
        'Sizes from 39 to 76 mm center distance',
        'Output torque up to 4,496 in. lb',
        'Gear ratios from 5:1 to 60:1',
        'IP69K ingress protection',
        'Solid, hollow and shrink-disc output options',
      ],
    },

    {
      id: 'series-b',
      title: 'Series B',

      image: coneDriveSeriesBImage,

      description:
        'Cone Drive Series B reducers provide an economical, flexible and compact solution for low-to-medium power applications, offering design flexibility and reliable performance.',

      tags: [
        'Compact',
        'Speed Reducer',
        'Industrial',
      ],

      features: [
        'Designed for low-to-medium power applications',
        'Up to 20 HP capability',
        'Output torque up to 7,540 in. lb',
        'Gear ratios from 5:1 to 3,600:1',
        'IP55 ingress protection',
        'Universal, torque-arm and flange mounting options',
      ],
    },

    {
      id: 'duo-drive',
      title: 'Duo Drive',

      image: coneDriveDuoDriveImage,

      description:
        'Cone Drive Duo Drive pinch roll reducers use a single worm on the input shaft to drive two gears simultaneously in opposite rotations. They are designed for high-torque applications such as cold-roll forming, tube mills and wire mills.',

      tags: [
        'Pinch Roll',
        'High Torque',
        'Metal Processing',
      ],

      features: [
        'Case sizes from 2 to 15 inch center distance',
        'Single and double reduction stages',
        'Output torque up to 480,646 in. lb',
        'Gear ratios up to 4,900:1',
        'Solid shaft and NEMA input options',
        'Solid or hollow output shaft options',
      ],
    },

    {
      id: 'double-enveloping-worm-gear-sets',
      title: 'Double-Enveloping Worm Gear Sets',

      image: coneDriveWormGearSetsImage,

      description:
        'Cone Drive double-enveloping worm gear sets are designed for high-torque power transmission and are available in standard sizes and ratios as well as custom configurations.',

      tags: [
        'Worm Gear',
        'High Torque',
        'Custom',
      ],

      features: [
        'Sizes from 1.5 to 52 inch CD',
        'Standard ratios from 5:1 to 70:1',
        'Standard, low and zero backlash options',
        'Multiple gear and worm material options',
        'Custom center-distance configurations',
        'Special ratios up to 200:1 for selected applications',
      ],
    },
  ],
};