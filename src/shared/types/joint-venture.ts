import type { StaticImageData } from 'next/image';

export type JointVentureProduct = {
  id: string;
  title: string;
  image?: StaticImageData;
  description?: string;
};

export type JointVenture = {
  id: string;
  slug: string;

  name: string;
  logo?: StaticImageData;

  tagline: string;
  description: string;

  heroImage?: StaticImageData;

  products: JointVentureProduct[];

  about: {
    title: string;
    description: string;
  };

  productsAndServices: string[];

  contact?: {
    email?: string;
    website?: string;
  };
};