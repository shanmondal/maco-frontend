import type { JointVenture } from '@/shared/types/joint-venture';

import koppernLogo from '@/assets/images/JV/koppernLogo.svg';
import koppernHero from '@/assets/images/JV/koppern/koppern-hero.png';

import briquetting from '@/assets/images/JV/koppern/briquetting.png';
import compaction from '@/assets/images/JV/koppern/compaction.png';
import comminution from '@/assets/images/JV/koppern/comminution.png';
import hotColdBriquetting from '@/assets/images/JV/koppern/hot-cold-briquetting.png';
import compactionProduct from '@/assets/images/JV/koppern/compaction-product.png';
import comminutionProduct from '@/assets/images/JV/koppern/comminution-product.png';

export const koppernJV: JointVenture = {
  id: 'koppern',
  slug: 'koppern',

  name: 'Köppern Maco Services India Private Limited',

  logo: koppernLogo,

  tagline: 'Roller Press Technology for Briquetting, Compacting & Grinding',

  description:
    '',

  heroImage: koppernHero,

  products: [
    {
      id: 'briquetting',
      title: 'Briquetting',
      image: briquetting,
    },
    {
      id: 'compaction',
      title: 'Compaction',
      image: compaction,
    },
    {
      id: 'comminution',
      title: 'Comminution',
      image: comminution,
    },
    {
      id: 'hot-cold-briquetting',
      title: 'Hot & Cold Briquetting',
      image: hotColdBriquetting,
    },
    {
      id: 'compaction-product',
      title: 'Compaction Product',
      image: compactionProduct,
    },
    {
      id: 'comminution-product',
      title: 'Comminution Product',
      image: comminutionProduct,
    },
  ],

  about: {
    title: 'About Köppern',
    description:
      'Joint Venture between Maschinenfabrik Köppern (Germany) and Maco Corporation (India) established in 1997. Specializes in the manufacturing, sales and service of briquetting machines and complete plants across India and neighboring countries. With in-house Pilot plant trial facility, turnkey project execution, and full lifecycle support, the company ensures end-to-end briquetting solutions.',
  },

  productsAndServices: [
    'Hydraulic roller press for Briquetting & Compaction',
    'HPGR / Wear resistant HEXADUR tyres for cement clinker grinding',
    'HPGR / Wear resistant stud liner for iron ore grinding',
  ],

  contact: {
    email: 'info@koeppern-kmspl.com',
    website: 'https://koeppern-international.com/en/',
  },
};