import type { JointVenture } from '@/shared/types/joint-venture';

import imsLogo from '@/assets/images/JV/imsLogo.png';
import imsHero from '@/assets/images/JV/ims/ims-hero.png';

import thicknessProfileGauge from '@/assets/images/JV/ims/thickness-profile-gauge.png';
import widthHoleEdgeCrackPinholeDetector from '@/assets/images/JV/ims/width-hole-edge-crack-pinhole-detector.png';
import tensiometer from '@/assets/images/JV/ims/tensiometer.png';
import thicknessGauge from '@/assets/images/JV/ims/thickness-gauge.png';
import coatingWeightGauge from '@/assets/images/JV/ims/coating-weight-gauge.png';
import surfaceInspectionSystem from '@/assets/images/JV/ims/surface-inspection-system.png';

export const imsJV: JointVenture = {
  id: 'ims',
  slug: 'ims',

  name: 'IMS Maco Services India Private Limited',

  logo: imsLogo,

  tagline:
    'Innovative Measurement Technology for Hot Rolling and Cold Rolling Mills, Plates, Tube Mills and Long Products',

  description: '',

  heroImage: imsHero,

  products: [
    {
      id: 'thickness-profile-gauge',
      title: 'Thickness Profile Gauge',
      image: thicknessProfileGauge,
    },
    {
      id: 'width-hole-edge-crack-pinhole-detector',
      title: 'Width, Hole, Edge Crack & Pinhole Detector',
      image: widthHoleEdgeCrackPinholeDetector,
    },
    {
      id: 'tensiometer',
      title: 'Tensiometer',
      image: tensiometer,
    },
    {
      id: 'thickness-gauge',
      title: 'Thickness Gauge',
      image: thicknessGauge,
    },
    {
      id: 'coating-weight-gauge',
      title: 'Coating Weight Gauge',
      image: coatingWeightGauge,
    },
    {
      id: 'surface-inspection-system',
      title: 'Surface Inspection System',
      image: surfaceInspectionSystem,
    },
  ],

  about: {
    title: 'IMS Maco Services India Private Limited',
    description:
      'Joint Venture between IMS Messsysteme GMBH (Germany) and Maco Corporation (India) established in 2005. IMS is a global leader in developing and producing isotope, X-ray, and optical measuring systems for industrial use in steel, aluminium, and other metal industries. IMS is a trusted partner in the application of innovative measurement technology.',
  },

  productsAndServices: [
    'Thickness & Thickness profile',
    'Tensiometer',
    'Width edge',
    'Crack',
    'Hole',
    'Pin hole',
    'Flatness',
    'Inclusion detection system',
    'Slab dimension & Inspection system',
    'Surface inspection system',
    'Speed & Length',
    'Temperature & Temperature cross profile',
    'Coating',
    'Width',
    'Billet contour and Profile',
    'Tube wall thickness',
    'Diameter, Length & Eccentricity',
  ],

  contact: {
    email: 'info-india@ims-gmbh.de',
    website: 'https://www.ims-gmbh.de',
  },
};