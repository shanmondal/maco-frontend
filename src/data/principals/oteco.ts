// OTECO
import otecoHero from '@/assets/images/principles/oteco/otecoHero.png';

import otecoFloatValvesImage from '@/assets/images/principles/oteco/otecoFloatValves.png';
import otecoPistonsImage from '@/assets/images/principles/oteco/otecoPistons.png';
import otecoGateValvesImage from '@/assets/images/principles/oteco/otecoGateValves.png';

import otecoLogo from '@/assets/logos/otecoLogo.jpg';
import { Solution } from '@/shared/types/sbu';


export const oteco:Solution={
  id: 'oteco',
  principal: 'OTECO',
  title: 'Oilfield Valves & Flow Control Equipment',

  description:
    'High-quality oilfield equipment and accessories including float valves, gate valves, pistons and related drilling equipment designed for reliable performance in demanding oilfield applications.',

  tags: [
    'Oil & Gas',
    'Oilfield Equipment',
    'Flow Control',
  ],

  image: otecoFloatValvesImage,
  logo: otecoLogo,
  heroImage: otecoHero,
  slug: 'oteco',

  about: {
    title: 'Reliable Oilfield Equipment & Accessories',

    description:
      'OTECO has been a leading manufacturer of high-quality oilfield equipment and accessories since 1948. Its product portfolio includes gate valves, float valves, pressure gauges, fluid end consumables, replacement rubber products and rig hardware. OTECO products are manufactured to exacting standards and are designed to provide reliable performance for demanding oilfield operations.',

    highlights: [
      'Oilfield equipment manufacturing since 1948',
      'Float valves and gate valves for drilling applications',
      'Products engineered for demanding oilfield environments',
      'High-quality manufacturing and reliable field performance',
    ],
  },

  products: [
    {
      id: 'oteco-float-valves',
      title: 'OTECO Float Valves',

      image: otecoFloatValvesImage,

      description:
        'OTECO drill pipe float valves and baffle plates feature high-quality single-piece body construction for reliable drilling operations. Available in plunger and flapper styles with automatic fill and pressure monitoring capabilities, with seals suitable for standard and sour gas service.',

      tags: [
        'Float Valves',
        'Drilling',
        'Oil & Gas',
      ],

      features: [
        'Single-piece body construction',
        'Available in plunger and flapper styles',
        'Automatic fill and pressure monitoring',
        'Compatible with standard and sour gas service',
        'Valve sizes ranging from 1-21/32 to 5-11/16 inches',
      ],
    },

    {
      id: 'oteco-bonded-urethane-pistons',
      title: 'OTECO Bonded Urethane & Premium Pistons',

      image: otecoPistonsImage,

      description:
        'OTECO bonded polyurethane pistons are designed to extend service life in triplex mud pumps. Their dense polyurethane construction provides resistance to abrasive fluids, chemicals, hydrocarbons and demanding drilling conditions.',

      tags: [
        'Mud Pump Pistons',
        'Urethane',
        'Oil & Gas',
      ],

      features: [
        'Extended service life in triplex mud pumps',
        'High resistance to abrasive drilling fluids',
        'Resistant to chemicals and hydrocarbons',
        'Reinforced fabric-backed construction',
        'Available in urethane and nitrile compounds',
      ],
    },

    {
      id: 'oteco-model-72-gate-valves',
      title: 'OTECO Model 72 Gate Valves',

      image: otecoGateValvesImage,

      description:
        'The OTECO Model 72 gate valve is designed for reliable oilfield service requiring working pressures up to 5,000 psi and temperatures up to 250°F. It provides dependable performance for mud systems, floor and standpipe manifolds and flow-line applications.',

      tags: [
        'Gate Valves',
        'Oilfield',
        'Flow Control',
      ],

      features: [
        'Working pressures up to 5,000 psi',
        'Temperature rating from -20°F to 250°F',
        'Available in 2, 3, 4 and 5 inch sizes',
        'Suitable for standard, sour gas and waterflood service',
        'Full-rising stem with clear valve position indication',
        'Body subs allow valve connection changes without replacing the valve',
      ],
    },
  ],
}