import clevelandWormGearImage from '@/assets/images/principles/cleveland/worm-gear.png';
import clevelandShaftMountImage from '@/assets/images/principles/cleveland/shaft-mount.png';
import clevelandLogo from '@/assets/logos/clevelandGearLogo.png';
import clevelandHero from '@/assets/images/principles/cleveland/cleveland-hero.png';

import { Solution } from '@/shared/types/sbu';

export const cleveland: Solution = {
  id: 'cleveland',
  principal: 'CLEVELAND GEAR',

  title: 'Industrial Gear Drives & Speed Reducers',

  description:
    'High-quality worm gears and shaft-mounted reducers engineered for reliable power transmission, efficient operation and demanding industrial applications.',

  tags: [
    'Gear Drives',
    'Speed Reducers',
    'Power Transmission',
  ],

  image: clevelandWormGearImage,
  logo: clevelandLogo,
  heroImage: clevelandHero,
  slug: 'cleveland',

  about: {
    title: 'Industry Leader in Worm Gears & Custom Drives',

    description:
      'Cleveland Gear is an industry leader in the manufacture of high-quality worm gears, speed reducers, variators and custom gear drives. With more than 100 years of experience, Cleveland Gear provides reliable power transmission solutions engineered for demanding industrial applications. Its product range includes worm gear speed reducers, shaft-mounted reducers and custom-designed gearing solutions.',

    highlights: [
      'More than 100 years of gear manufacturing experience',
      'High-quality worm gears and speed reducers',
      'Solutions for demanding industrial applications',
      'Custom gear drive engineering capability',
    ],
  },

  products: [
    {
      id: 'worm-gear',
      title: 'Worm Gear',

      image: clevelandWormGearImage,

      description:
        'Cleveland Gear worm gear drives provide reliable, compact and efficient power transmission for industrial machinery. Designed for demanding operating conditions, these reducers offer dependable torque transmission and smooth operation.',

      tags: [
        'Worm Gear',
        'Speed Reducer',
        'Industrial',
      ],

      features: [
        'Compact and efficient design',
        'High torque transmission capability',
        'Reliable operation under demanding conditions',
        'Reduced maintenance requirements',
        'Suitable for a wide range of industrial applications',
      ],
    },

    {
      id: 'shaft-mounts',
      title: 'Shaft Mounts',

      image: clevelandShaftMountImage,

      description:
        'Cleveland Gear shaft-mounted reducers are designed for efficient power transmission in demanding industrial environments. Their compact configuration eliminates the need for external support structures and simplifies installation.',

      tags: [
        'Shaft Mounted',
        'Gear Reducer',
        'Industrial',
      ],

      features: [
        'Compact shaft-mounted configuration',
        'Eliminates external support structures',
        'Available in multiple reducer sizes',
        'High-strength cast iron housing',
        'Hardened and ground helical gearing',
        'Designed for reliable long-term operation',
      ],
    },
  ],
};