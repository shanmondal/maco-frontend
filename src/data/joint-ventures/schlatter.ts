import type { JointVenture } from '@/shared/types/joint-venture';

import schlatterLogo from '@/assets/images/JV/schlatterLogo.svg';
import schlatterHero from '@/assets/images/JV/schlatter/schlatter-hero.png';

import stationaryWeldingMachines from '@/assets/images/JV/schlatter/stationary-welding-machines.png';
import wireButtWeldingMachine from '@/assets/images/JV/schlatter/wire-butt-welding-machine.png';
import mobileRailWeldingMachines from '@/assets/images/JV/schlatter/mobile-rail-welding-machines.png';

export const schlatterJV: JointVenture = {
  id: 'schlatter',
  slug: 'schlatter',

  name: 'Schlatter Maco India Private Limited',

  logo: schlatterLogo,

  tagline: 'Resistance Welding Technology & Wire Production',

  description: '',

  heroImage: schlatterHero,

  products: [
    {
      id: 'stationary-welding-machines',
      title: 'Stationary Welding Machines - GAAS80',
      image: stationaryWeldingMachines,
    },
    {
      id: 'wire-butt-welding-machine',
      title: 'Wire Butt Welding Machine',
      image: wireButtWeldingMachine,
    },
    {
      id: 'mobile-rail-welding-machines',
      title: 'Mobile Rail Welding Machines',
      image: mobileRailWeldingMachines,
    },
  ],

  about: {
    title: 'Schlatter Maco India Private Limited',
    description:
      'Joint Venture Between Schlatter Group (Switzerland) and Maco Corporation (India) established in 2021, Schlatter is a leading provider of resistance welding systems for the production of industrial and reinforcement mesh, as well as rail welding applications.',
  },

  productsAndServices: [
    'Mesh welding',
    'Industrial mesh & Wire fence welding machines',
    'Stationary rail welding system',
    'Mobile rail welding system',
  ],

  contact: {
    email: 'india@schlattergroup.com',
    website: 'https://www.schlattergroup.com',
  },
};