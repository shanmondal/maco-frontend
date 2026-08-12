import { Solution } from "@/shared/types/sbu";
//esco
import escoHero from '@/assets/images/principles/esco/escoHero.png';
import escoLogo from '@/assets/logos/escoLogo.png';
import proFillBucketImage from '@/assets/images/principles/esco/proFillBucketImage.png';
import draglineChainImage from '@/assets/images/principles/esco/draglineChainImage.png';
import proLinkImage from '@/assets/images/principles/esco/proLinkImage.png';
import sv2Image from '@/assets/images/principles/esco/sv2Image.png';
import hardRockImage from '@/assets/images/principles/esco/hardRockImage.png';


export const esco : Solution ={
  id: "esco",
  principal: "ESCO",
  title: "Mining Wear Parts & Dragline Solutions",
  description:
    "Industry-leading mining wear parts, dragline buckets and ground engaging tools engineered to maximize productivity, safety and equipment life.",

  tags: [
    "Mining",
    "Wear Parts",
    "Ground Engaging Tools",
  ],

  image: proFillBucketImage,
  logo: escoLogo,
  heroImage: escoHero,
  slug: "esco",

  about: {
    title: "Global Leader in Mining Wear Parts & Ground Engaging Tools",

    description:
      "ESCO, a Weir Group company, is a global leader in mining wear parts, dragline buckets and ground engaging tools. Trusted by mining operations worldwide, ESCO delivers engineered solutions that improve productivity, increase equipment life and reduce operating costs. As an authorized ESCO partner, Maco supplies advanced mining solutions backed by technical expertise and nationwide support.",

    highlights: [
      "Part of the Weir Group",
      "World leader in Ground Engaging Tools (GET)",
      "Engineered solutions for mining & infrastructure",
      "Authorized ESCO partner in India",
    ],
  },

  products: [
    {
      id: "profil-dragline-bucket",
      title: "ProFill® Dragline Bucket",
      image: proFillBucketImage,
      description:
        "Custom-engineered dragline buckets designed to maximize bucket fill, improve productivity and reduce drag energy across demanding mining operations.",

      tags: [
        "Flagship",
        "Dragline",
        "Mining",
      ],

      features: [
        "Optimized bucket geometry",
        "Faster bucket filling",
        "Lower drag energy consumption",
        "Improved payload capacity",
        "Engineered for maximum productivity",
      ],
    },

    {
      id: "dragline-chains",
      title: "Dragline Chains",
      image: draglineChainImage,
      description:
        "Heavy-duty dragline chains engineered with proprietary alloys to deliver superior wear resistance and extended service life.",

      tags: [
        "Wear Parts",
        "Dragline",
        "Mining",
      ],

      features: [
        "Superior wear resistance",
        "High-strength proprietary alloy",
        "Extended service life",
        "Reduced maintenance",
        "Reliable field performance",
      ],
    },

    {
      id: "prolink-chain",
      title: "ProLink® Mechanical Repair Chain",
      image: proLinkImage,
      description:
        "Mechanical repair chain links enabling faster installation and reduced downtime without hot-work requirements.",

      tags: [
        "Maintenance",
        "Repair",
        "Mining",
      ],

      features: [
        "Hammerless installation",
        "No hot-work required",
        "Reduced downtime",
        "Improved operator safety",
        "Longer operating life",
      ],
    },

    {
      id: "sv2-tooth-system",
      title: "SV2 Mining Tooth System",
      image: sv2Image,
      description:
        "Advanced hammerless tooth system delivering improved penetration, longer wear life and enhanced productivity for mining equipment.",

      tags: [
        "GET",
        "Tooth System",
        "Mining",
      ],

      features: [
        "Hammerless locking system",
        "Improved wear life",
        "Better penetration",
        "Enhanced productivity",
        "Superior operator safety",
      ],
    },

    {
      id: "hard-rock-dredging",
      title: "Hard-rock Dredging",
      image: hardRockImage,
      description:
        "High-performance dredging wear systems designed to improve productivity and extend system life in demanding hard-rock applications.",

      tags: [
        "Dredging",
        "Wear Parts",
        "Mining",
      ],

      features: [
        "Hammerless locking technology",
        "Long service life",
        "Reduced maintenance",
        "Improved productivity",
        "Optimized for hard-rock applications",
      ],
    },
  ],
}