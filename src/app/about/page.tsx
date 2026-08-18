// src/app/about/page.tsx
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  Globe2,
  Users,
  MapPin,
  ShieldCheck,
  Lightbulb,
  Handshake,
  Target,
} from 'lucide-react';
import steelIcon from "@/assets/images/about/steelIcon.png"
import dtIcon from "@/assets/images/about/dtIcon.png"
import miningIcon from "@/assets/images/about/miningIcon.png"
import ogIcon from "@/assets/images/about/ogIcon.png"
import accessIcon from "@/assets/images/about/accessIcon.png"
import railIcon from "@/assets/images/about/railIcon.png"
import heroImg from "@/assets/images/about/aboutHero.png"
import aboutSbu from "@/assets/images/about/aboutSbu.png"

//awawrds
import awardrec1 from '@/assets/images/about/vehcle_protection.png';
import awardcer1 from '@/assets/images/about/award-1-certificate.png'

import awardrec2 from '@/assets/images/about/etbengal.png';
import awardcer2 from '@/assets/images/about/etbengalrec.png';

import awardrec3 from '@/assets/images/about/midroc.png';
import awardcer3 from '@/assets/images/about/midrocaward.png';

import awardrec4 from '@/assets/images/about/himgiri.png';
import awardcer4 from '@/assets/images/about/himgiriaward.png';

import awardrec5 from '@/assets/images/about/Koba_Award.png';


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

const businessAreas = [
  {
    title: 'Steel',
    description:
      'Advanced engineering solutions supporting steel manufacturing and processing.',
      icon:steelIcon,
  },
  {
    title: 'Drive & Transmission',
    description:
      'Reliable power transmission and motion control solutions for industry.',
      icon:dtIcon,
  },
  {
    title: 'Mining',
    description:
      'Specialized equipment and solutions for demanding mining environments.',
      icon:miningIcon,
  },
  {
    title: ' Oil/Gas',
    description:
      'Reliable technologies supporting critical energy and oil & gas operations.',
      icon:ogIcon,
  },
  {
    title: 'Access ',
    description:
      'Professional access equipment and rental solutions for elevated work.',
      icon:accessIcon,
  },
  {
    title: 'Railways',
    description:
      'Specialized equipment and technologies supporting modern railway infrastructure.',
      icon:railIcon,
  },
];

const values = [
  {
    title: 'Integrity',
    description:
      'We conduct business with honesty, transparency and ethics.',
    icon: ShieldCheck,
  },
  {
    title: 'Commitment',
    description:
      'We are committed to delivering excellence in everything we do.',
    icon: Handshake,
  },
  {
    title: 'Innovation',
    description:
      'We embrace innovation to create value and drive sustainable growth.',
    icon: Lightbulb,
  },
  {
    title: 'Safety',
    description:
      'We prioritize the safety of our people, customers and communities.',
    icon: ShieldCheck,
  },
  {
    title: 'Partnership',
    description:
      'We build long-term relationships based on trust and respect.',
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
    <section className="relative max-h-[520px] overflow-hidden bg-red-500 overflow-hidden">
  {/* Background Image */}
  <Image
    src={heroImg}
    alt="MACO industrial operations"
    fill
    priority
    className="object-cover object-center"
  />

  {/* Dark/light readability overlays */}
  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10" />

  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

  {/* Content */}
  <div className="relative z-10 mx-auto flex  max-w-7xl items-center px-6 py-4 lg:px-8">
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
{/* 
      <div className="mt-9 flex flex-wrap gap-4">
        <button
          className="
            inline-flex h-12 items-center gap-2
            rounded-full
            bg-[#0066B3]
            px-7
            font-semibold
            text-white
            shadow-lg
            shadow-[#0066B3]/20
            transition
            hover:bg-[#00579A]
          "
        >
          Our Solutions
          <ArrowRight size={17} />
        </button>

        <button
          className="
            inline-flex h-12 items-center gap-2
            rounded-full
            border border-slate-300
            bg-white/95
            px-7
            font-semibold
            text-[#0066B3]
            shadow-sm
            backdrop-blur-sm
            transition
            hover:border-[#0066B3]
          "
        >
          Get in Touch
          <ArrowRight size={17} />
        </button>
      </div> */}
    </div>
  </div>
</section>

      {/* Who We Are */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5A623]" />
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
                Why Industries Trust Maco?
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight text-[#064B87] sm:text-5xl">
              A Legacy of Trust.
              <br />
              A Future of Possibilities.
            </h2>

            <div className="mt-7 max-w-xl space-y-5 text-[16px] leading-7 text-slate-600">
              <p>
                Maco Corporation is a leading provider of industrial solutions
                in India, partnering with global principals to deliver
                high-performance products and services.
              </p>

              <p>
                With a strong presence across multiple industries and a
                commitment to innovation, we help businesses improve
                efficiency, enhance safety and drive sustainable growth.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div key={stat.label}>
                    <Icon className="mb-3 h-7 w-7 text-[#0066B3]" />

                    <p className="text-2xl font-bold text-[#064B87]">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

         <div className="relative">
  <div className="relative aspect-[4/4.5] overflow-hidden rounded-3xl shadow-xl">
    {/* Background Video */}
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 h-full w-full object-cover"
    >
      <source src="/videos/why-maco.mp4" type="video/mp4" />
    </video>

    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#064B87]/70 via-transparent to-transparent" />

    {/* Content */}
    <div className="relative z-10 flex h-full items-end p-8">
      <div className="rounded-2xl bg-white/90 p-6 backdrop-blur-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#0066B3]">
          MACO Corporation
        </p>

        <p className="mt-2 text-2xl font-bold text-[#064B87]">
          Building Relationships
        </p>
      </div>
    </div>
  </div>

  {/* Decorative dots */}
  <div className="absolute -bottom-6 -right-6 hidden h-28 w-28 bg-[radial-gradient(#F5A623_1.5px,transparent_1.5px)] [background-size:10px_10px] lg:block" />
</div>
        </div>
      </section>

      {/* Business Areas */}
      <section className="bg-[#F5F9FD] py-0">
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
          <div className="relative h-72 overflow-hidden">
  <Image
    src={aboutSbu}
    alt="MACO Business Areas"
    fill
    className="object-cover"
  />

  <div className="absolute inset-0 bg-black/10" />

  <div className="relative z-10 flex h-full items-end justify-center px-8 pb-10 bg-black/30">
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

            <div className="grid grid-cols-2 bg-[#064B87] md:grid-cols-3 lg:grid-cols-6">
              {businessAreas.map((area) => (
                <div
                  key={area.title}
                  className="border-b border-white/15 p-6 text-center text-white lg:border-b-0 lg:border-r last:border-r-0"
                >
                  <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#F5A623] text-[#064B87]">
                    <Image src={area.icon} alt={area.title} width={28} height={28} />
                  </div>

                  <h3 className="font-bold">{area.title}</h3>

                  <p className="mt-2 text-xs leading-5 text-white/70">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* At a Glance */}
      {/* <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#0066B3]">
              MACO at a Glance
            </span>

            <h2 className="mt-3 text-4xl font-bold text-[#064B87]">
              Built on Scale. Driven by Trust.
            </h2>
          </div>

          <div className="mt-12 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['55+', 'Years of Experience'],
              ['35+', 'Global Principals'],
              ['600+', 'Employees'],
              ['Pan India', 'Presence'],
              ['Global', 'Operations'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="border-b border-slate-200 p-8 text-center lg:border-b-0 lg:border-r last:border-r-0"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0066B3]/10">
                  <Globe2 className="h-6 w-6 text-[#0066B3]" />
                </div>

                <p className="mt-5 text-3xl font-bold text-[#064B87]">
                  {value}
                </p>

                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      {/* =====================================================
    AWARDS & RECOGNITIONS
===================================================== */}
<section className="bg-white py-24">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">

    {/* Section Heading */}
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
        Our commitment to quality, reliability and long-term partnerships
        has been recognized by leading organizations across the industries
        we serve.
      </p>
    </div>

    {/* Awards */}
    <div className="space-y-10">

      {/* Award 1 */}
      <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md lg:grid-cols-[1fr_1fr_1fr]">

        {/* Receiving Image */}
        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src={awardrec1}
            alt="MACO receiving award"
            className="h-[260px] w-full object-cover"
            width={260}
            height={260}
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
            Growth Award for Vehicle Fire Protection System India 2017
          </h3>
        </div>

        {/* Actual Award */}
        <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-5">
          <Image
            src={awardcer1}
            alt="Growth Award certificate"
            className="h-full w-full object-contain"
            width={260}
            height={260}
          />
        </div>
      </div>

      {/* Award 2 */}
      <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md lg:grid-cols-[1fr_1fr_1fr]">

        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src={awardrec2}
            alt="MACO receiving award"
            className="h-[260px] w-full object-cover"
            width={260}
            height={260}
          />
        </div>

        <div className="px-2 text-center lg:px-8">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
            <Award className="h-6 w-6 text-[#0066B3]" />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">
            Recognition
          </p>

          <h3 className="mt-3 text-xl font-bold leading-7 text-[#064B87]">
            ET Bengal Corporate Awards for Best Financial Performance 2015
          </h3>
        </div>

        <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-5">
          <Image
            src={awardcer2}
            alt="Best Financial Performance award"
            className="h-full w-full object-contain"
            width={260}
            height={260}
          />
        </div>
      </div>

      {/* Award 3 */}
      <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md lg:grid-cols-[1fr_1fr_1fr]">

        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src={awardrec3}
            alt="MACO receiving award"
            className="h-[260px] w-full object-cover"
            width={260}
            height={260}
          />
        </div>

        <div className="px-2 text-center lg:px-8">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
            <Award className="h-6 w-6 text-[#0066B3]" />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">
            Recognition
          </p>

          <h3 className="mt-3 text-xl font-bold leading-7 text-[#064B87]">
            Midroc Challenge 2015
          </h3>
        </div>

        <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-5">
          <Image
            src={awardcer3}
            alt="Midroc Challenge award"
            className="h-full w-full object-contain"
            width={260}
            height={260}
          />
        </div>
      </div>

      {/* Award 4 */}
      <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md lg:grid-cols-[1fr_1fr_1fr]">

        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src={awardrec4}
            alt="MACO receiving award"
            className="h-[260px] w-full object-cover"
            width={260}
            height={260}
          />
        </div>

        <div className="px-2 text-center lg:px-8">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
            <Award className="h-6 w-6 text-[#0066B3]" />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">
            Recognition
          </p>

          <h3 className="mt-3 text-xl font-bold leading-7 text-[#064B87]">
            GRSE Himgiri Metalock Engineering Award 2022
          </h3>
        </div>

        <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-5">
          <Image
            src={awardcer4}
            alt="GRSE Himgiri award"
            className="h-full w-full object-contain"
            width={260}
            height={260}
          />
        </div>
      </div>

      {/* Award 5 */}
      <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md lg:grid-cols-[1fr_1fr_1fr]">

        <div className="overflow-hidden rounded-2xl bg-slate-100">
          <Image
            src={awardrec5}
            alt="MACO receiving award"
            className="h-[260px] w-full object-cover"
            width={260}
            height={260}
          />
        </div>

        <div className="px-2 text-center lg:px-8">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#0066B3]/10">
            <Award className="h-6 w-6 text-[#0066B3]" />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">
            Recognition
          </p>

          <h3 className="mt-3 text-xl font-bold leading-7 text-[#064B87]">
            KOBA Award
          </h3>
        </div>

        <div className="flex h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-5">
          <Image
            src={awardrec5}
            alt="KOBA award"
            className="h-full w-full object-contain"
            width={260}
            height={260}
          />
        </div>
      </div>

    </div>
  </div>
</section>

      {/* Values */}
      <section className="bg-[#064B87] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5A623]" />

              <span className="text-sm font-bold uppercase tracking-[0.18em]">
                Our Values
              </span>

              <span className="h-[2px] w-8 bg-[#F5A623]" />
            </div>

            <h2 className="text-4xl font-bold">
              What Drives MACO Forward
            </h2>
          </div>

          <div className="mt-14 grid md:grid-cols-5">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="border-b border-white/20 p-7 text-center md:border-b-0 md:border-r last:border-r-0"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F5A623]/60">
                    <Icon className="h-6 w-6 text-[#F5A623]" />
                  </div>

                  <h3 className="mt-5 font-bold">{value.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-white/70">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}