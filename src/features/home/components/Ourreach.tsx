import { MapPin, ArrowRight } from 'lucide-react';

import IndiaMap from './Indiamap';
import Container from '@/shared/layout/Container';
import reach from '@/assets/images/maco_presense.jpeg';
import Image from 'next/image';
interface LocationPill {
  label: string;
  href: string;
}

const locations: LocationPill[] = [
  { label: 'India — Multiple Cities', href: '/contact-us#india' },
  { label: 'UAE', href: '/contact-us#uae' },
  { label: 'Saudi Arabia', href: '/contact-us#saudi-arabia' },
  { label: 'Oman & Qatar', href: '/contact-us#oman-qatar' },
  { label: 'United Kingdom', href: '/contact-us#uk' },
  { label: 'Europe', href: '/contact-us#europe' },
];

export default function OurReach() {
  return (
    <section className="bg-[#0f4583] py-14 sm:py-20 lg:py-10">
     
        <div className="grid items-center gap-12 lg:grid-cols-2 justify-between  w-full lg:gap-20">
          {/* Left: copy + pills */}
          <div className="flex flex-col pl-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Our Reach
              </span>
              <span className="mt-3 block h-[3px] w-10 rounded-full bg-orange-500" />
            </div>

            <h2 className="mt-6 text-4xl font-extrabold leading-[1.15] text-white sm:text-[2.75rem]">
              Present where your
              <br /> projects are
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-white/80">
              Serving industry across India, the Middle East, and Europe through
              a growing network of sales, service, and project offices — now
              spanning 6 countries.
            </p>

            {/* Location pills */}
            <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {locations.map((loc) => (
                <a
                  key={loc.label}
                  href={loc.href}
                  className="group flex items-center gap-2.5 rounded-lg bg-white/10 px-5 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-white/[0.18]"
                >
                  <MapPin className="h-[18px] w-[18px] shrink-0 text-orange-500" />
                  <span className="flex-1">{loc.label}</span>
                </a>
              ))}
            </div>

            <a
              href="/contact-us"
              className="mt-8 inline-flex w-fit items-center gap-2.5 rounded-lg border border-white/30 bg-transparent px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[#1257a8]"
            >
              View All Locations
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Right: India map card */}
          <div className="relative flex items-center justify-center">
            <div className="relative  w-full max-w-full overflow-hidden rounded-2xl bg-white/[0.06] p-5 sm:p-7">
              {/* decorative radar rings, clipped to the rounded card */}
              {/* <div
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
              >
                <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
                <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-white/10" />
              </div> */}

              <div className="relative h-full w-full flex items-center overflow-hidden rounded-xl bg-white shadow-lg">
                {/* <IndiaMap /> */}
                <Image src={reach} alt="" />
              </div>
            </div>
          </div>
        </div>
  
    </section>
  );
}
