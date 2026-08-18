import type { JointVenture } from '@/shared/types/joint-venture';

import desmetLogo from '@/assets/images/JV/desmetLogo.webp';
import desmetHero from '@/assets/images/JV/desmet/desmet-hero.png';

import mgBasedReagent from '@/assets/images/JV/desmet/mg-based-reagent.png';
import cac2BasedReagent from '@/assets/images/JV/desmet/cac2-based-reagent.png';
import caoBasedReagent from '@/assets/images/JV/desmet/cao-based-reagent.png';
import caoAl2o3BasedReagent from '@/assets/images/JV/desmet/cao-al2o3-based-reagent.png';
import slagFluidizer from '@/assets/images/JV/desmet/slag-fluidizer.png';
import binderSolidWasteRecycling from '@/assets/images/JV/desmet/binder-solid-waste-recycling.png';

export const desmetJV: JointVenture = {
  id: 'desmet',
  slug: 'desmet',

  name: 'Desmet Reagent India Private Limited',

  logo: desmetLogo,

  tagline: 'Total Solution for Hot Metal & Steel Desulphurisation',

  description: '',

  heroImage: desmetHero,

  products: [
    {
      id: 'mg-based-reagent',
      title: 'Mg Based Reagent',
      image: mgBasedReagent,
    },
    {
      id: 'cac2-based-reagent',
      title: 'CaC₂ Based Reagent',
      image: cac2BasedReagent,
    },
    {
      id: 'cao-based-reagent',
      title: 'CaO Based Reagent',
      image: caoBasedReagent,
    },
    {
      id: 'cao-al2o3-based-reagent',
      title: 'CaO.Al₂O₃ Based Reagent',
      image: caoAl2o3BasedReagent,
    },
    {
      id: 'slag-fluidizer',
      title: 'Slag Fluidizer',
      image: slagFluidizer,
    },
    {
      id: 'binder-solid-waste-recycling',
      title: 'Binder - Solid Waste Recycling',
      image: binderSolidWasteRecycling,
    },
  ],

  about: {
    title: 'Desmet Reagent India Private Limited',
    description: 'DESMET REAGENT PVT LTD, is a manufacturer and supplier of Desulphurising reagents and Total Desulphurising Management provider for iron and steel industry since 2002.Since the beginning, Desmet has continuously pursued a corporate philosophy to provide customer oriented services to steel plants in India.',
  },

  productsAndServices: [
    'Mg Based Reagent',
    'CaC₂ Based Reagent',
    'CaO Based Reagent',
    'CaO.Al₂O₃ Based Reagent',
    'Slag Fluidizer',
    'Binder',
    'DS Management',
  ],

  contact: {
    email: 'info@desmet.in',
    website: 'https://www.desmet.in',
  },
};