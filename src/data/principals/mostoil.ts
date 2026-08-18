// MOST Oilflow
import mostoilHero from '@/assets/images/principles/mostoil/mostoilHero.png';
import tubingRotatorImage from '@/assets/images/principles/mostoil/tubingRotator.png';
import mostoilLogo from '@/assets/logos/mostoilLogo.png';
import { Solution } from '@/shared/types/sbu';

export const mostoil:Solution = {
  id: 'mostoil',
  principal: 'MOST',
  title: 'Oilfield Production Equipment',

  description:
    'Original MOST Oilflow products for the oil & gas industry, including tubing rotators and other practical solutions designed to improve artificial lift production efficiency and extend tubing life.',

  tags: [
    'Oil & Gas',
    'Tubing Rotators',
    'Artificial Lift',
  ],

  image: tubingRotatorImage,
  logo: mostoilLogo,
  heroImage: mostoilHero,
  slug: 'mostoil',

  about: {
    title: 'Original MOST Oilflow Products for the Oil & Gas Industry',

    description:
      'Millennium Oilflow Systems & Technology Inc. (MOST™) develops practical and innovative solutions for oil production using artificial lift systems. Its products are designed to increase productivity by extending tubing well life, helping reduce work-over and operating costs while improving field performance. MOST combines in-house engineering and manufacturing capabilities with a focus on continuous product improvement and provides products manufactured and tested to industry standards.',

    highlights: [
      'Specialized solutions for the oil & gas industry',
      'Products designed for artificial lift systems',
      'Helps extend tubing well life',
      'Designed to reduce work-over and operating costs',
      'In-house engineering and manufacturing capabilities',
    ],
  },

  products: [
    {
      id: 'tubing-rotator',
      title: 'Tubing Rotator',

      image: tubingRotatorImage,

      description:
        'The SURFACE TUBING ROTATOR reduces production costs and extends the life of production tubing by allowing the entire inside circumference of the tubing to wear evenly. The rotator becomes part of the well head assembly and is designed to work with both rod pumping systems and progressing cavity pumping systems.',

      tags: [
        'Tubing Rotator',
        'Artificial Lift',
        'Oil & Gas',
      ],

      features: [
        'Designed and tested to API 6A specifications',
        'Patented technology',
        'Worm gear and rotor are completely sealed to prevent clogging and extend service life',
        'Nitrided parts to prevent galling',
        'Shear collar prevents over-torquing on the tubing',
        'Easy to install',
        'Rotation rate of about 1.5 revolutions per day with ratchet for SRP wells',
        'Electric motor option for PCP wells',
      ],
    },
  ],
};