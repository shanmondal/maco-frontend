import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

import contactHero from '@/assets/images/contact/contactHero.png.jpeg';

export default function ContactHero() {
  return (
    <section className="relative min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <Image
        src={contactHero}
        alt="Contact MACO Corporation"
        fill
        priority
        className=" w-full h-full"
      />

      {/* Blue Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-r from-[#004F91]/95 via-[#0066B3]/75 to-[#0066B3]/10" /> */}

      {/* Content */}
      {/* <div className="relative z-10 mx-auto flex min-h-[430px] max-w-7xl items-center px-6 lg:px-8">
        <div className="max-w-2xl text-white"> */}
          {/* Breadcrumb */}
          {/* <div className="mb-8 flex items-center gap-2 text-sm text-white/80">
            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              Home
            </Link>

            <ChevronRight size={15} />

            <span className="text-white">Contact Us</span>
          </div> */}

          {/* Heading */}
          {/* <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Contact Us
          </h1> */}

          {/* Orange Accent */}
          <div className="my-6 h-1 w-12 bg-orange-400" />

          {/* Description */}
          {/* <p className="max-w-xl text-base leading-7 text-white/90 sm:text-lg">
            We believe in building lasting relationships and are always here
            to help. Connect with us for any inquiries, partnerships or
            support.
          </p>
        </div>
      </div> */}

      {/* Bottom Curve */}
      {/* <div className="absolute bottom-0 left-0 h-12 w-full rounded-t-[50%] bg-white" /> */}
    </section>
  );
}