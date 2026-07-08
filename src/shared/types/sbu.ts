import { StaticImageData } from "next/image";

export interface Solution {
  id: string;
  principal: string;
  title: string;
  slug: string;
  description: string;
  tags: string[];
  logo?: StaticImageData ;
  image?: StaticImageData;
}

export interface SBU {
  id: string;
  name: string;
  href: string;
  solutions: Solution[];
}


