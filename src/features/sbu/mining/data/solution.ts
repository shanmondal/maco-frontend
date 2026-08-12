import { SBU } from '@/shared/types/sbu';

// Temporary assets (replace later)
// import placeholderImage from "@/assets/images/products/placeholder-card.png";
// import placeholderImage from '@/assets/images/products/drives-transmission/gewes-card.png';
// import ansulLogo from '@/assets/logos/ansulLogo.png';

// import wirecoLogo from '@/assets/logos/wirecoLogo.png';

//ansul
// import dcsImage from '@/assets/images/principles/ansul/dry-c.png';
// import lvsImage from '@/assets/images/principles/ansul/liquid-v.png';
// import igsImage from '@/assets/images/principles/ansul/ingern.png';
// import ansulHero from '@/assets/images/principles/ansul/ansulHero.jpeg';
//eaton
// import eatonLogo from '@/assets/logos/eatonLogo.png';
// import eatonHero from '@/assets/images/principles/eaton/eatonHero.png';
// import airflexBrakeImage from '@/assets/images/principles/eaton/airflexBrakeImage.png';
// //wireco
// import wirecoHero from '@/assets/images/principles/wireco/wirecoHero.png';
// import wirecoImage from '@/assets/images/principles/wireco/wirecoImage.png';
// //esco
// import escoHero from '@/assets/images/principles/esco/escoHero.png';
// import escoImage from '@/assets/images/principles/esco/escoImage.png';
// import proFillBucketImage from '@/assets/images/principles/esco/proFillBucketImage.png';
// import draglineChainImage from '@/assets/images/principles/esco/draglineChainImage.png';
// import proLinkImage from '@/assets/images/principles/esco/proLinkImage.png';
// import sv2Image from '@/assets/images/principles/esco/sv2Image.png';
// import hardRockImage from '@/assets/images/principles/esco/hardRockImage.png';

import { wireco } from '@/data/principals/wireco';
import { ansul } from '@/data/principals/ansul';
import { eaton } from '@/data/principals/eaton';
import { esco } from '@/data/principals/esco';
import { maestro } from '@/data/principals/maestro';
import { minearc } from '@/data/principals/minearc';
export const miningSolutions: SBU = {
  id: 'mining',
  name: 'Mining',
  href: '/sbu/mining',

  solutions: [ansul, eaton, wireco, esco, maestro, minearc,],
};
