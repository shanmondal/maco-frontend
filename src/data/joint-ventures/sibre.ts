import type { JointVenture } from '@/shared/types/joint-venture';

import sibreLogo from '@/assets/images/JV/sibreLogo.png';
import sibreHero from '@/assets/images/JV/sibre/sibre-hero.png';

import ehtDrumDiscBrakes from '@/assets/images/JV/sibre/eht-drum-disc-brakes.png';
import forgedWheelAssembly from '@/assets/images/JV/sibre/forged-wheel-wheel-assembly.png';
import sheaves from '@/assets/images/JV/sibre/sheaves.png';
import liftingMagnets from '@/assets/images/JV/sibre/lifting-magnets.png';
import forgedHookHookBlock from '@/assets/images/JV/sibre/forged-hook-hook-block.png';
import couplings from '@/assets/images/JV/sibre/couplings.png';

export const sibreJV: JointVenture = {
  id: 'sibre',
  slug: 'sibre',

  name: 'SIBRE Brakes India Pvt. Ltd.',

  logo: sibreLogo,

  tagline: 'Mechanical Drive Components & Lifting Equipments',

  description: '',

  heroImage: sibreHero,

  products: [
    {
      id: 'eht-drum-disc-brakes',
      title: 'EHT Drum & Disc Brakes',
      image: ehtDrumDiscBrakes,
    },
    {
      id: 'forged-wheel-wheel-assembly',
      title: 'Forged Wheel & Wheel Assembly',
      image: forgedWheelAssembly,
    },
    {
      id: 'sheaves',
      title: 'Sheaves',
      image: sheaves,
    },
    {
      id: 'lifting-magnets',
      title: 'Lifting Magnets',
      image: liftingMagnets,
    },
    {
      id: 'forged-hook-hook-block',
      title: 'Forged Hook & Hook Block',
      image: forgedHookHookBlock,
    },
    {
      id: 'couplings',
      title: 'Coupling',
      image: couplings,
    },
  ],

  about: {
    title: 'SIBRE Brakes India Pvt. Ltd.',
    description:
      'A Joint SIBRE Siegeland Bremsen GmbH and Maco Corporation (India) Pvt. Ltd. Established in 2005, specializes in Designs, Manufactures, and Distributes industrial brake systems and drive components, and has been supporting businesses with their services for over 60 years. All products and processes are characterized by safety, reliability, sustainability, and high quality, certified according to ISO 9001:2015.',
  },

  productsAndServices: [
    'EHT Drum & Disc Brakes',
    'Hydraulic Emergency Disc Brakes',
    'Forged Hook & Hook Block',
    'Forged Wheel & Wheel Assemblies',
    'Lifting Magnets',
    'Couplings',
    'Retro fitting',
    'Refurbishment & Maintenance',
  ],

  contact: {
    email: 'info@sibre.in',
    website: 'https://www.sibre.de',
  },
};