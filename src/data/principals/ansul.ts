import ansulLogo from '@/assets/logos/ansulLogo.png';

import dcsImage from '@/assets/images/principles/ansul/dry-c.png';
import lvsImage from '@/assets/images/principles/ansul/liquid-v.png';
import igsImage from '@/assets/images/principles/ansul/ingern.png';
import ansulHero from '@/assets/images/principles/ansul/ansulHero.jpeg';
import { Solution } from '@/shared/types/sbu';



      export const ansul: Solution = {id: 'ansul',
      principal: 'ANSUL',
      title: 'Fire Suppression Systems',
      description:
        'Automatic fire suppression solutions protecting mining vehicles and heavy off-road equipment.',
      tags: ['Safety', 'Mining', 'Off-Road'],
      image: dcsImage,
      logo: ansulLogo,
      heroImage: ansulHero,
      slug: 'ansul',
      about: {
  title: "Complete Fire Protection Solutions for Heavy Equipment",
  description:
    "Maco supplies a comprehensive range of ANSUL fire suppression systems for off-road mining and construction equipment across India. Designed to provide rapid fire detection and suppression, these systems protect critical machinery in both underground and open-cast mining environments. With over a century of innovation, ANSUL is globally recognized for its fire protection technologies, trusted by industries and government organizations worldwide.",

  highlights: [
    "Global leader in fire suppression since 1915",
    "Automatic & manual fire protection systems",
    "Designed for mining & heavy-duty equipment",
    "Pan-India supply and technical support",
  ],
},
      products: [
        {
          id: 'dry-chemical-system',
          title: 'Dry Chemical System',
          image: dcsImage,
          description:
            'Automatic dry chemical fire suppression system designed for off-road mining and construction equipment.',
          tags: ['Dry Chemical', 'Fire Suppression', 'Mining'],

          features: [
            'Automatic fire detection & suppression',
            'Rapid flame knockdown',
            'Designed for heavy mining equipment',
            'Reliable operation in harsh environments',
            'Low maintenance design',
          ],

          applications: [
            'Mining Trucks',
            'Excavators',
            'Loaders',
            'Construction Equipment',
          ],
        },

        {
          id: 'liquid-vehicle-system',
          title: 'Liquid Vehicle System (LVS)',
          image: lvsImage,
          description:
            'Wet chemical fire suppression solution providing rapid cooling and fire suppression for heavy vehicles.',
          tags: ['Wet Chemical', 'Fire Suppression', 'Mining'],

          features: [
            'Rapid cooling technology',
            'Foam-forming suppression agent',
            'Excellent protection for engine compartments',
            'Fast automatic activation',
            'Suitable for harsh operating conditions',
          ],

          applications: [
            'Mining Equipment',
            'Heavy Vehicles',
            'Construction Machinery',
            'Industrial Fleets',
          ],
        },

        {
          id: 'inergen-gas-system',
          title: 'INERGEN Gas System',
          image: igsImage,
          description:
            'Clean-agent gaseous fire suppression system for enclosed critical industrial applications.',
          tags: ['Gaseous', 'Fire Suppression', 'Industrial'],

          features: [
            'Clean-agent fire suppression',
            'Safe for occupied spaces',
            'Zero residue after discharge',
            'Protects sensitive equipment',
            'Fast response time',
          ],

          applications: [
            'Control Rooms',
            'Electrical Panels',
            'Data Centers',
            'Industrial Facilities',
          ],
        },
      ],
    }