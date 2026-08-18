import { StaticImageData } from "next/image";
export interface Product {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  tags?: string[];

  // New fields
  features?: string[];
  applications?: string[];
}

export interface Solution {
  id: string;
  principal: string;
  title: string;
  description: string;
  tags: string[];
  image?: StaticImageData;
  logo?: StaticImageData;
  slug: string;
  about?: {
    title: string;
    description: string;
    highlights: string[];
  };
heroImage?: StaticImageData;
  products?: any[];
}
// export interface Solution {
//   id: string;
//   principal: string;
//   title: string;
//   slug: string;
//   description: string;
//   tags: string[];
//   logo?: StaticImageData ;
//   image?: StaticImageData;
// }

export interface SBU {
  id: string;
  name: string;
  href: string;
  solutions: Solution[];
}


