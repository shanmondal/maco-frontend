
"use client";
import Container from './Container';
import Link from 'next/link';
import {
  // Facebook,
  // Twitter,
  // Linkedin,
  // Instagram,
  Phone,
  Mail,
  MapPin,
  PenLine,
  ChevronRight,
  ChevronDown,
  ArrowUp,
} from 'lucide-react';
import logo from '@/assets/logos/maco_logo.png';
import Image from 'next/image';
const businessUnits = [
  { label: 'Steel', href: '/sbu/steel' },
  { label: 'Railway', href: '/sbu/railways' },
  { label: 'Mining', href: '/sbu/mining' },
  { label: 'Oil & Gas', href: '/sbu/oilandgas' },
  { label: 'Drives & Transmission', href: '/sbu/drives-transmission' },
  { label: 'Access', href: '/sbu/access' },
];

const jointVentures = [
  { label: 'Desmet', href: '/joint-ventures/desmet' },
  { label: 'Koppern', href: '/joint-ventures/koppern' },
  { label: 'IMS', href: '/joint-ventures/ims' },
  { label: 'Metalock', href: '/joint-ventures/metalock' },
  { label: 'Sibre', href: '/joint-ventures/sibre' },
  { label: 'Schlatter', href: '/joint-ventures/schlatter' },
];

const quickLinks = [
  { label: 'Why Maco', href: '/about' },
  { label: 'Our Clientele', href: '/about' },
  { label: 'Case Studies', href: '/blog' },
  { label: 'Grievance Portal', href: '/about' },
  { label: 'CSR', href: '/about' },
  { label: 'Gallery', href: '/about' },
];

// const socials = [
//   { Icon: Facebook, href: 'https://www.facebook.com/macocorporation/', label: 'Facebook' },
//   { Icon: Twitter, href: 'https://twitter.com/MacoCorporation', label: 'Twitter' },
//   { Icon: Linkedin, href: 'https://www.linkedin.com/company/18129688/', label: 'LinkedIn' },
//   { Icon: Instagram, href: 'https://www.instagram.com/macocorporation/', label: 'Instagram' },
// ];

function SocialIcon({
  // Icon,
  href,
  label,
}: {
  // Icon: typeof Facebook;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition-colors hover:border-orange-400 hover:bg-orange-500 hover:text-white"
    >
      {/* <Icon className="h-4 w-4" strokeWidth={2} /> */}
    </a>
  );
}

function FooterLinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-3">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="group flex items-center justify-between text-sm text-slate-300 transition-colors hover:text-white"
          >
            <span>{label}</span>
            <ChevronRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-orange-400" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-white">
        {title}
      </h3>
      <span className="mb-5 mt-2 block h-0.5 w-9 rounded-full bg-orange-500" />
      <FooterLinkList links={links} />
    </div>
  );
}

function MobileAccordionGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <details className="group border-b border-white/10 py-4 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold uppercase tracking-wide text-white">
        {title}
        <ChevronDown className="h-4 w-4 text-slate-300 transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="mt-4 pl-1">
        <FooterLinkList links={links} />
      </div>
    </details>
  );
}

function ContactStrip() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <Phone className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Call Us
            </p>
            <a
              href="tel:18008906226"
              className="block truncate text-sm font-medium text-sky-400 hover:text-sky-300"
            >
              1800 890 6226
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <Mail className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Email Us
            </p>
            <a
              href="mailto:info@macocorporation.com"
              className="block truncate text-sm font-medium text-sky-400 hover:text-sky-300"
            >
              info@macocorporation.com
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <MapPin className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Our Location
            </p>
            <p className="truncate text-sm font-medium text-slate-200">
              India | Bangladesh | GCC
            </p>
          </div>
        </div>
      </div>

      <Link
        href="/contact#contact-main"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 sm:w-auto"
      >
        <PenLine className="h-4 w-4" />
        ENQUIRE NOW
      </Link>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0a1f3a] text-slate-300">
      <Container>
        <div className="py-12 md:py-16">
          {/* ---------- Desktop / tablet layout ---------- */}
          <div className="hidden md:grid md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-10">
            {/* Brand column */}
            <div>
              <div className="mb-5 flex items-center gap-2">
                 <Image src={logo} alt="MACO" className="h-12 w-auto object-contain mr-2" />
              </div>
              <p className="-mt-4 mb-5 text-xs font-medium uppercase tracking-wide text-slate-400">
                Building Relationships
              </p>
              <p className="mb-6 text-sm leading-relaxed text-slate-400">
                Maco boasts a client base exceeding 1000 satisfied customers,
                representing 35+ foreign manufacturers. Our commitment
                extends to end-to-end project execution and supplying world
                class engineering products to major industries in India,
                Bangladesh and GCC Countries.
              </p>
              {/* <div className="flex gap-3">
                {socials.map((s) => (
                  <SocialIcon key={s.label} {...s} />
                ))}
              </div> */}
            </div>

            <FooterColumn title="Our Business Units" links={businessUnits} />
            <FooterColumn
              title="Joint Ventures & Group Companies"
              links={jointVentures}
            />
            <FooterColumn title="Quick Links" links={quickLinks} />
          </div>

          {/* ---------- Mobile layout ---------- */}
          <div className="md:hidden">
            <div className="mb-5 flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-tight text-white">
                MACO
              </span>
              <span className="h-3 w-3 rounded-full bg-gradient-to-br from-orange-400 to-sky-400" />
            </div>
            <p className="-mt-4 mb-5 text-xs font-medium uppercase tracking-wide text-slate-400">
              Building Relationships
            </p>
            <p className="mb-6 text-sm leading-relaxed text-slate-400">
              Maco boasts a client base exceeding 1000 satisfied customers,
              representing 35+ foreign manufacturers. Our commitment extends
              to end-to-end project execution and supplying world class
              engineering products to major industries in India, Bangladesh
              and GCC Countries.
            </p>
            {/* <div className="mb-2 flex gap-3">
              {socials.map((s) => (
                <SocialIcon key={s.label} {...s} />
              ))}
            </div> */}

            <div className="mt-2">
              <MobileAccordionGroup title="Our Business Units" links={businessUnits} />
              <MobileAccordionGroup
                title="Joint Ventures & Group Companies"
                links={jointVentures}
              />
              <MobileAccordionGroup title="Quick Links" links={quickLinks} />
            </div>
          </div>

          {/* ---------- Contact strip (shared) ---------- */}
          <div className="mt-10">
            <ContactStrip />
          </div>

          {/* ---------- Bottom bar ---------- */}
          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400 sm:text-sm">
              © 2025 Maco Corporation India Pvt. Ltd. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-300 sm:text-sm">
              <a href="/contact" className="hover:text-white">
                Contact Us
              </a>
              <span className="text-slate-600">|</span>
              <a
                href="/pdf/MACO-Privacy-Policy.pdf"
                className="hover:text-white"
              >
                Privacy Policy
              </a>
              <span className="text-slate-600">|</span>
              <a href="/sitemap.xml" className="hover:text-white">
                Site Map
              </a>
            </div>

            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center self-end rounded-full bg-white text-[#0a1f3a] shadow-md transition-transform hover:-translate-y-0.5 sm:self-auto"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}