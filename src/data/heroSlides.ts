import heroImage from '@/assets/images/hero/maco_hero.png';
import rentalHero from '@/assets/images/hero/rental_hero.png';
import projectsHero from '@/assets/images/hero/projects_hero.png';

export const heroSlides = [
  {
    id: 'industrial',

    badge: '55+ Years of Industrial Excellence',

    title: 'Partnering For Industrial',
    highlight: 'Growth',

    description:
      'Delivering world-class engineering solutions, industrial equipment, project execution and technical expertise across critical industries since 1967.',

    image: heroImage,

    primaryButton: 'Explore Solutions',
    secondaryButton: 'Talk To An Expert',
  },

  {
    id: 'rental',

    badge: 'Industrial Rental Solutions',

    title: "India's Trusted",
    highlight: 'Rental Partner',

    description:
      'Flexible rental solutions including aerial work platforms, HDPE composite mats and industrial equipment backed by nationwide support and technical expertise.',

    image: rentalHero,

    primaryButton: 'Explore Rentals',
    secondaryButton: 'Request Rental',
  },

  {
    id: 'projects',

    badge: 'Engineering Projects & EPC',

    title: 'Engineering Project',
    highlight: 'Excellence',

    description:
      'From concept to commissioning, MACO delivers EPC projects, technical consultancy, industrial maintenance and engineering services across critical industries.',

    image: projectsHero,

    primaryButton: 'Explore Services',
    secondaryButton: 'Talk To Our Team',
  },
];