// src/app/about/page.tsx

import Image from 'next/image';
import {
  Award,
  Globe2,
  Users,
  MapPin,
  Target,
  CheckCircle2,
  Cog,
  Wrench,
  Settings,
  ShieldCheck,
  Lightbulb,
  Handshake,
} from 'lucide-react';

import steelIcon from '@/assets/images/about/steelIcon.png';
import dtIcon from '@/assets/images/about/dtIcon.png';
import miningIcon from '@/assets/images/about/miningIcon.png';
import ogIcon from '@/assets/images/about/ogIcon.png';
import accessIcon from '@/assets/images/about/accessIcon.png';
import railIcon from '@/assets/images/about/railIcon.png';

import heroImg from '@/assets/images/about/aboutHero.png';
import aboutSbu from '@/assets/images/about/aboutSbu.png';

// Awards
import awardrec1 from '@/assets/images/about/vehcle_protection.png';
import awardcer1 from '@/assets/images/about/award-1-certificate.png';

import awardrec2 from '@/assets/images/about/etbengal.png';
import awardcer2 from '@/assets/images/about/etbengalrec.png';

import awardrec3 from '@/assets/images/about/midroc.png';
import awardcer3 from '@/assets/images/about/midrocaward.png';

import awardrec4 from '@/assets/images/about/himgiri.png';
import awardcer4 from '@/assets/images/about/himgiriaward.png';

import awardrec5 from '@/assets/images/about/Koba_Award.png';


// =====================================================
// STATS
// =====================================================

const stats = [
  {
    value: '55+',
    label: 'Years of Experience',
    icon: Award,
  },
  {
    value: '35+',
    label: 'Global Principals',
    icon: Globe2,
  },
  {
    value: '600+',
    label: 'Employees',
    icon: Users,
  },
  {
    value: 'Pan India',
    label: 'Presence',
    icon: MapPin,
  },
];


// =====================================================
// BUSINESS AREAS
// =====================================================

const businessAreas = [
  {
    title: 'Steel',
    description:
      'Advanced engineering solutions supporting steel manufacturing and processing.',
    icon: steelIcon,
  },
  {
    title: 'Drive & Transmission',
    description:
      'Reliable power transmission and motion control solutions for industry.',
    icon: dtIcon,
  },
  {
    title: 'Mining',
    description:
      'Specialized equipment and solutions for demanding mining environments.',
    icon: miningIcon,
  },
  {
    title: 'Oil & Gas',
    description:
      'Reliable technologies supporting critical energy and oil & gas operations.',
    icon: ogIcon,
  },
  {
    title: 'Access',
    description:
      'Professional access equipment and rental solutions for elevated work.',
    icon: accessIcon,
  },
  {
    title: 'Railways',
    description:
      'Specialized equipment and technologies supporting modern railway infrastructure.',
    icon: railIcon,
  },
];


// =====================================================
// WHY INDUSTRIES TRUST MACO - SERVICES
// =====================================================

const services = [
  'Industrial equipment and technology solutions',
  'Technical consultation and product selection',
  'Project engineering and execution',
  'Installation and commissioning',
  'Equipment rental and support',
  'Spare parts and after-sales service',
];


// =====================================================
// AWARDS
// =====================================================

const awards = [
  {
    receivingImage: awardrec1,
    awardImage: awardcer1,
    title: 'Growth Award for Vehicle Fire Protection System India 2017',
    receivingAlt: 'MACO receiving Growth Award',
    awardAlt: 'Growth Award certificate',
  },
  {
    receivingImage: awardrec2,
    awardImage: awardcer2,
    title: 'ET Bengal Corporate Awards for Best Financial Performance 2015',
    receivingAlt: 'MACO receiving ET Bengal Corporate Award',
    awardAlt: 'ET Bengal Corporate Award',
  },
  {
    receivingImage: awardrec3,
    awardImage: awardcer3,
    title: 'Midroc Challenge 2015',
    receivingAlt: 'MACO receiving Midroc Challenge Award',
    awardAlt: 'Midroc Challenge Award',
  },
  {
    receivingImage: awardrec4,
    awardImage: awardcer4,
    title: 'GRSE Himgiri Metalock Engineering Award 2022',
    receivingAlt: 'MACO receiving GRSE Himgiri Award',
    awardAlt: 'GRSE Himgiri Metalock Engineering Award',
  },
  {
    receivingImage: awardrec5,
    awardImage: awardrec5,
    title: 'KOBA Award',
    receivingAlt: 'MACO KOBA Award',
    awardAlt: 'KOBA Award',
  },
];


// =====================================================
// PAGE
// =====================================================

export default function AboutPage() {
  return (
    <div className="bg-white">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative max-h-[520px] overflow-hidden bg-[#eaf5fc]">

        <Image
          src={heroImg}
          alt="MACO industrial operations"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Readability overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex max-w-7xl items-center px-6 py-20 lg:px-8">
          <div className="max-w-2xl">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5A623]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
                About Us
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-[#064B87] sm:text-6xl lg:text-5xl">
              55+ Years of
              <br />
              Building Relationships.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-700">
              For over five decades, Maco Corporation has been delivering
              world-class engineering solutions and creating value for
              industries across India and beyond.
            </p>

          </div>
        </div>
      </section>


      {/* =====================================================
          WHY INDUSTRIES TRUST MACO
      ===================================================== */}

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">

          {/* Left Content */}
          <div>

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5A623]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
                Why Industries Trust Maco
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight text-[#064B87] sm:text-5xl">
              Why Industries
              <br />
              Trust Maco
            </h2>

            <p className="mt-7 max-w-xl text-[16px] leading-7 text-slate-600">
              At Maco, we focus on more than supplying equipment. We
              understand the customer's application and provide solutions
              that support performance, safety, reliability and operational
              efficiency.
            </p>

            <h3 className="mt-8 text-lg font-bold text-[#064B87]">
              Our services include:
            </h3>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-[#0066B3]"
                  />

                  <p className="text-sm leading-6 text-slate-600">
                    {service}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-7 max-w-xl text-[16px] leading-7 text-slate-600">
              Our experienced teams work closely with customers to
              understand their requirements and recommend practical,
              application-specific solutions.
            </p>

          </div>


          {/* Right Video */}
          <div className="relative">

            <div className="relative aspect-[4/4.5] overflow-hidden rounded-3xl shadow-xl">

              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source
                  src="/videos/why-maco.mp4"
                  type="video/mp4"
                />
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-[#064B87]/70 via-transparent to-transparent" />

              <div className="relative z-10 flex h-full items-end p-8">
                <div className="rounded-2xl bg-white/90 p-6 backdrop-blur-sm">

                  <p className="text-sm font-semibold uppercase tracking-wider text-[#0066B3]">
                    MACO Corporation
                  </p>

                  <p className="mt-2 text-2xl font-bold text-[#064B87]">
                    Engineering Solutions
                  </p>

                </div>
              </div>

            </div>

            <div className="absolute -bottom-6 -right-6 hidden h-28 w-28 bg-[radial-gradient(#F5A623_1.5px,transparent_1.5px)] [background-size:10px_10px] lg:block" />

          </div>

        </div>
      </section>


      {/* =====================================================
          GLOBAL TECHNOLOGY. LOCAL EXPERTISE.
      ===================================================== */}

      <section className="bg-[#F5F9FD] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Content */}
            <div>

              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#F5A623]" />

                <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
                  Our Technology Advantage
                </span>
              </div>

              <h2 className="text-4xl font-bold leading-tight text-[#064B87] sm:text-5xl">
                Global Technology.
                <br />
                Local Expertise.
              </h2>

              <p className="mt-7 max-w-xl text-[16px] leading-7 text-slate-600">
                Maco collaborates with established international technology
                providers to offer world-class industrial products backed by
                local engineering knowledge and customer support.
              </p>

              <p className="mt-5 max-w-xl text-[16px] leading-7 text-slate-600">
                Our long-term relationships with customers and technology
                partners reflect our commitment to quality, technical
                excellence and dependable service.
              </p>

            </div>


            {/* Technology Cards */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
                  <Globe2 className="h-6 w-6 text-[#0066B3]" />
                </div>

                <h3 className="mt-5 font-bold text-[#064B87]">
                  Global Technology
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Access to established international technology providers
                  and world-class industrial products.
                </p>
              </div>


              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
                  <Cog className="h-6 w-6 text-[#0066B3]" />
                </div>

                <h3 className="mt-5 font-bold text-[#064B87]">
                  Engineering Expertise
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Local engineering knowledge supporting practical
                  application-specific solutions.
                </p>
              </div>


              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
                  <ShieldCheck className="h-6 w-6 text-[#0066B3]" />
                </div>

                <h3 className="mt-5 font-bold text-[#064B87]">
                  Quality
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  A commitment to quality and technical excellence across
                  our solutions and services.
                </p>
              </div>


              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
                  <Handshake className="h-6 w-6 text-[#0066B3]" />
                </div>

                <h3 className="mt-5 font-bold text-[#064B87]">
                  Long-Term Partnerships
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Strong relationships with customers and technology
                  partners built on dependable service.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          BUSINESS AREAS
      ===================================================== */}

      <section className="bg-[#F5F9FD] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="text-center">

            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5A623]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
                Our Business Areas
              </span>

              <span className="h-[2px] w-8 bg-[#F5A623]" />
            </div>

            <h2 className="text-4xl font-bold text-[#064B87]">
              Engineering Across Industries
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Our expertise spans critical industries where reliability,
              performance and technical excellence matter most.
            </p>

          </div>


          <div className="mt-12 overflow-hidden rounded-3xl">

            {/* Banner */}
            <div className="relative h-72 overflow-hidden">

              <Image
                src={aboutSbu}
                alt="MACO Business Areas"
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/10" />

              <div className="relative z-10 flex h-full items-end justify-center bg-black/30 px-8 pb-10">

                <div className="text-center">

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white drop-shadow-md">
                    MACO Business Network
                  </p>

                  <h3 className="mt-3 text-3xl font-bold text-white drop-shadow-md">
                    Connecting Engineering Solutions
                  </h3>

                </div>

              </div>

            </div>


            {/* Business Cards */}
            <div className="grid grid-cols-2 bg-[#064B87] md:grid-cols-3 lg:grid-cols-6">

              {businessAreas.map((area) => (
                <div
                  key={area.title}
                  className="border-b border-white/15 p-6 text-center text-white lg:border-b-0 lg:border-r last:border-r-0"
                >

                  <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5A623] text-[#064B87]">

                    <Image
                      src={area.icon}
                      alt={area.title}
                      width={28}
                      height={28}
                    />

                  </div>

                  <h3 className="font-bold">
                    {area.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-white/70">
                    {area.description}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          VISION & MISSION
      ===================================================== */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid gap-8 md:grid-cols-2">

            {/* Vision */}
            <div className="relative overflow-hidden rounded-3xl bg-[#064B87] p-10 text-white">

              <div className="absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(#F5A623_1.5px,transparent_1.5px)] [background-size:10px_10px] opacity-40" />

              <div className="relative">

                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F5A623]/60">
                  <Lightbulb className="h-7 w-7 text-[#F5A623]" />
                </div>

                <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-[#F5A623]">
                  Our Vision
                </p>

                <h2 className="mt-3 text-3xl font-bold">
                  Creating Long-Term Value
                </h2>

                <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
                  To create long-term value through engineering excellence,
                  innovative technologies and customer-focused solutions.
                </p>

              </div>

            </div>


            {/* Mission */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">

              <div className="relative">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0066B3]/10">
                  <Target className="h-7 w-7 text-[#0066B3]" />
                </div>

                <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
                  Our Mission
                </p>

                <h2 className="mt-3 text-3xl font-bold text-[#064B87]">
                  Delivering Reliable Solutions
                </h2>

                <p className="mt-5 text-base leading-7 text-slate-600">
                  To deliver reliable engineering solutions while building
                  lasting relationships with customers, employees, technology
                  partners and other stakeholders through integrity, quality
                  and continuous improvement.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          AWARDS & RECOGNITIONS
      ===================================================== */}

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Heading */}
          <div className="mb-14">

            <div className="mb-4 flex items-center gap-3">

              <span className="h-[2px] w-8 bg-[#F5A623]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
                Awards & Recognitions
              </span>

            </div>

            <h2 className="text-4xl font-bold text-[#064B87] sm:text-5xl">
              Recognized for Excellence
            </h2>

            <p className="mt-4 max-w-2xl text-slate-600">
              Our commitment to quality, reliability and long-term
              partnerships has been recognized by leading organizations
              across the industries we serve.
            </p>

          </div>


          {/* Awards */}
          <div className="space-y-10">

            {awards.map((award, index) => (
              <div
                key={award.title}
                className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md lg:grid-cols-[1fr_1fr_1fr]"
              >

                {/* Receiving Image */}
                <div className="overflow-hidden rounded-2xl bg-slate-100">

                  <Image
                    src={award.receivingImage}
                    alt={award.receivingAlt}
                    className="h-[260px] w-full object-cover"
                    width={500}
                    height={300}
                  />

                </div>


                {/* Award Name */}
                <div className="px-2 text-center lg:px-8">

                  <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
                    <Award className="h-6 w-6 text-[#0066B3]" />
                  </div>

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">
                    Recognition
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-7 text-[#064B87]">
                    {award.title}
                  </h3>

                </div>


                {/* Actual Award */}
                <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-5">

                  <Image
                    src={award.awardImage}
                    alt={award.awardAlt}
                    className="h-full w-full object-contain"
                    width={500}
                    height={300}
                  />

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =====================================================
          FOOTER SPACE
      ===================================================== */}

      <section className="bg-[#064B87] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">

          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#F5A623]">
            MACO Corporation
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Engineering Excellence. Lasting Relationships.
          </h2>

        </div>
      </section>

    </div>
  );
}