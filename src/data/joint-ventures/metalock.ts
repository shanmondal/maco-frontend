import type { JointVenture } from '@/shared/types/joint-venture';

import metalockLogo from '@/assets/images/JV/metalockLogo.png';
import metalockHero from '@/assets/images/JV/metalock/metalock-hero.png';

import laserSurveyRollingMillHousing from '@/assets/images/JV/metalock/laser-survey-rolling-mill-housing.png';
import machiningRollingMillHousing from '@/assets/images/JV/metalock/machining-rolling-mill-housing.png';
import machiningGeneratorRotorJournal from '@/assets/images/JV/metalock/machining-generator-rotor-journal.png';
import machiningTurbineControlValve from '@/assets/images/JV/metalock/machining-turbine-control-valve.png';
import machiningSlewBearingFlange from '@/assets/images/JV/metalock/machining-slew-bearing-flange.png';
import machiningForgingPress from '@/assets/images/JV/metalock/machining-forging-press.png';

export const metalockJV: JointVenture = {
  id: 'metalock',
  slug: 'metalock',

  name: 'Metalock Maco Engineering India Private Limited',

  logo: metalockLogo,

  tagline: 'In-situ Machining',

  description: '',

  heroImage: metalockHero,

  products: [
    {
      id: 'laser-survey-rolling-mill-housing',
      title: 'Laser Survey of Rolling Mill Housing',
      image: laserSurveyRollingMillHousing,
    },
    {
      id: 'machining-rolling-mill-housing',
      title: 'Machining of Rolling Mill Housing',
      image: machiningRollingMillHousing,
    },
    {
      id: 'machining-generator-rotor-journal',
      title: 'Machining of Generator Rotor Journal',
      image: machiningGeneratorRotorJournal,
    },
    {
      id: 'machining-turbine-control-valve',
      title: 'Machining of Turbine Control Valve',
      image: machiningTurbineControlValve,
    },
    {
      id: 'machining-slew-bearing-flange',
      title: 'Machining of Slew Bearing Flange',
      image: machiningSlewBearingFlange,
    },
    {
      id: 'machining-forging-press',
      title: 'Machining of Forging Press',
      image: machiningForgingPress,
    },
  ],

  about: {
    title: 'Metalock Maco Engineering India Private Limited',
    description:
      'Joint Venture between Metalock Group (Sweden) and Maco Corporation (India) established in 2009, Metalock is an ISO 9001:2015, 14001:2015, and 45001:2018 certified and offers world-class on-site machining services. With operations across UK, Germany, Sweden, France, South Africa, UAE, India and Saudi Arabia, Metalock serves key industries including Steel, Power, Marine, Forging, Petrochemical and Heavy Engineering and more.',
  },

  productsAndServices: [
    'Rolling mills',
    'Gearboxes',
    'Flanges',
    'Shafts, Turbines & Generators',
    'Forging presses',
    'Hydro turbines',
    'Marine & Offshore',
    'Power equipment',
    'General (Deep hole drilling, Tapping, Reaming, Rotary drum grinding)',
  ],

  contact: {
    email: 'metalockengineering.com',
    website: 'info@metalock.in',
  },
};