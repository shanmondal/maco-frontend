export type InternationalContact = {
  region: string;
  icon: StaticImageData;
  address: string;
  email: string;
  phone: string;
};
import india from "@/assets/icons/india.png";
import middleEast from "@/assets/icons/middleeast.png";
import usa from "@/assets/icons/usa.png";
import bangladesh from "@/assets/icons/bangladesh.png";
import europe from "@/assets/icons/europe.png";
import { StaticImageData } from "next/image";

export const internationalContacts: InternationalContact[] = [
  {
    region: 'India',
    icon: india,
    address:
      '2/5 Sarat Bose Road, 7th Floor, Sukhsagar Apartment, Kolkata 700 020',
    email: 'info@macocorporation.com',
    phone: '+1800 890 6226',
  },
  {
    region: 'Middle East',
    icon: middleEast,
    address: 'P.O. Box# 513517, SAIF Zone, Sharjah, UAE',
    email: 'info.me@macocorporation.com',
    phone: '+971 5666 86206 / 5291 80235',
  },
  {
    region: 'USA',
    icon: usa,
    address: 'Suite# 620, 9800 Center Pkwy, Houston, TX 77036',
    email: 'arjunpatel@macousa.com',
    phone: '+1 95455 21718',
  },
  {
    region: 'Bangladesh',
    icon: bangladesh,
    address:
      '1st Floor, House No. 39, Road No. 13/15, Block D, Banani, Dhaka 1213',
    email: 'jbanerjee@macocorporation.com',
    phone: '+880 17800 06770',
  },
  {
    region: 'Europe',
    icon: europe,
    address: 'Dummy Europe Office Address',
    email: 'europe@macocorporation.com',
    phone: '+00 000 000 0000',
  },
];