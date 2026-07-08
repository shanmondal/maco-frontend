// import {
//   Building2,
//   Cog,
//   Factory,
//   Shield,
//   Train,
//   Briefcase,
//   Droplets,
// } from 'lucide-react';

// import Container from '@/shared/layout/Container';
// import OrganizationCard from './OrganizationCard';

// import {
//   strategicBusinessUnits,
//   groupCompanies,
// } from '@/data/organization';

// export default function OrganizationSection() {
//   const sbuIcons = [
//     <Factory size={22} />,
//     <Cog size={22} />,
//     <Shield size={22} />,
//     <Train size={22} />,
//     <Building2 size={22} />,
//     <Droplets size={22} />,
//     <Briefcase size={22} />,
//   ];

//   return (
//     <section className="bg-[#F7F9FC] py-20">
//       <Container>
//         {/* Header */}

//         <div className="text-center">
//           <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F58220]">
//             Our Organisation
//           </span>

//           <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#F58220]" />

//           <h2 className="mt-8 text-4xl font-bold text-[#0A2540] lg:text-5xl">
//             Business Units & Group Network
//           </h2>

//           <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-600">
//             Seven strategic business units supported by global
//             partnerships and specialized group companies.
//           </p>
//         </div>

//         {/* Main Grid */}

//         <div className="mt-14 grid gap-8 lg:grid-cols-2">
//           {/* SBU */}

//           <div className="rounded-3xl border bg-white p-6 shadow-sm">
//             <div className="mb-6 flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold text-[#0066B3]">
//                   STRATEGIC BUSINESS UNITS
//                 </p>

//                 <h3 className="mt-1 text-2xl font-bold text-[#0A2540]">
//                   Core Verticals
//                 </h3>
//               </div>

//               <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-[#0066B3]">
//                 7 SBUs
//               </span>
//             </div>

//             <div className="space-y-3">
//               {strategicBusinessUnits.map((unit, index) => (
//                 <OrganizationCard
//                   key={unit.title}
//                   title={unit.title}
//                   subtitle={unit.subtitle}
//                   icon={sbuIcons[index]}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* JV + Group */}

//           <div className="rounded-3xl border bg-white p-6 shadow-sm">
//             <div className="mb-6 flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-semibold text-green-600">
//                   CORPORATE NETWORK
//                 </p>

//                 <h3 className="mt-1 text-2xl font-bold text-[#0A2540]">
//                   JV & Group Companies
//                 </h3>
//               </div>

//               <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-600">
//                 7 Companies
//               </span>
//             </div>

//             <div className="space-y-3">
//               {groupCompanies.map((company) => (
//                 <OrganizationCard
//                   key={company.title}
//                   title={company.title}
//                   subtitle={company.subtitle}
//                   logo={company.logo}
//                   badge={company.type}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }











import Container from '@/shared/layout/Container';
import { strategicBusinessUnits, groupCompanies } from '@/data/organization';

// SBU image imports — replace these with your actual image assets
import steelImg from '@/assets/images/sbu/steel.jpg';
import drivesImg from '@/assets/images/sbu/drives.jpg';
import miningImg from '@/assets/images/sbu/mining.jpg';
import railwaysImg from '@/assets/images/sbu/railways.jpg';
import accessImg from '@/assets/images/sbu/access.jpg';
import oilGasImg from '@/assets/images/sbu/oil-gas.jpg';
import Image from 'next/image';
// import projectsImg from '@/assets/images/sbu/projects.jpg';
import { StaticImageData } from 'next/image';
const sbuImages = [
  steelImg,
  drivesImg,
  miningImg,
  railwaysImg,
  accessImg,
  oilGasImg,
  // projectsImg,
];

// ─── SBU card ────────────────────────────────────────────────────────────────

type SBUCardProps = {
  title: string;
  subtitle: string;
  image: StaticImageData;
};

function SBUCard({ title, subtitle, image }: SBUCardProps) {
  return (
    <button
      className="
        group flex w-full items-center gap-0 overflow-hidden
        rounded-xl border border-slate-200 bg-white text-left
        transition-all duration-200
        hover:border-[#0066B3]/30 hover:bg-slate-50
      "
    >
      <Image
        src={image}
        alt={title}
        className="h-[72px] w-[88px] shrink-0 object-cover"
      />

      <div className="min-w-0 flex-1 px-4 py-3">
        <h4 className="text-sm font-semibold text-[#0A2540]">{title}</h4>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
          {subtitle}
        </p>
      </div>

      <span
        className="
          shrink-0 pr-4 text-slate-400
          transition-transform duration-200
          group-hover:translate-x-1
        "
      >
        →
      </span>
    </button>
  );
}

// ─── Group company card ───────────────────────────────────────────────────────

type GroupCardProps = {
  title: string;
  subtitle: string;
  logo: string;
  type: 'JV' | 'GROUP';
  wide?: boolean;
};

function GroupCard({ title, subtitle, logo, type, wide }: GroupCardProps) {
  return (
    <button
      className={`
        group flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3
        text-left transition-all duration-200
        hover:border-[#0066B3]/25 hover:bg-slate-50
        ${wide ? 'col-span-3 flex-row items-center sm:flex-col sm:items-start' : ''}
      `}
    >
      {/* Logo area */}
      <div className={`flex h-9 items-center ${wide ? 'mr-3 sm:mr-0' : ''}`}>
        <Image
          src={logo}
          alt={title}
          className="max-h-8 max-w-[96px] object-contain"
        />
      </div>

      {/* Text */}
      <div className={`min-w-0 flex-1 ${wide ? '' : ''}`}>
        <p className="text-xs font-semibold text-[#0A2540]">{title}</p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
          {subtitle}
        </p>
      </div>

      {/* Footer */}
      <div
        className={`
          flex items-center justify-between
          ${wide ? 'ml-auto shrink-0' : 'mt-auto w-full'}
        `}
      >
        <span
          className={`
            rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide
            ${type === 'JV'
              ? 'bg-blue-50 text-[#0066B3]'
              : 'bg-green-50 text-green-700'}
          `}
        >
          {type}
        </span>
        <span className="text-xs text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      </div>
    </button>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

export default function OrganizationSection() {
  const jvCompanies = groupCompanies.filter((c) => c.type === 'JV');
  const groupOnly = groupCompanies.filter((c) => c.type === 'GROUP');
  const allCompanies = [...jvCompanies, ...groupOnly];

  // Last company spans full width if total is odd
  const mainCompanies = allCompanies.slice(0, allCompanies.length - 1);
  const lastCompany = allCompanies[allCompanies.length - 1];

  return (
    <section className="bg-[#F7F9FC] py-16 lg:py-20">
      <Container>

        {/* ── Header ── */}
        <div className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#F58220]">
            Our Organisation
          </span>
          <div className="mx-auto mt-3 h-[3px] w-12 rounded-full bg-[#F58220]" />
          <h2 className="mt-5 text-3xl font-bold text-[#0A2540] lg:text-[44px] lg:leading-tight">
            Structured to Deliver. Built for Growth.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-500">
            Our diversified business units and strong group companies work
            together to provide end-to-end industrial solutions.
          </p>
        </div>

        {/* ── Two-column grid ── */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          {/* ── LEFT: SBUs ── */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0066B3]">
                  Business Units
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0A2540]">
                  Core Verticals
                </h3>
              </div>
              {/* <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0066B3]">
                7 SBUs
              </span> */}
            </div>

            <div className="flex flex-col gap-2">
              {strategicBusinessUnits.map((unit, i) => (
                <SBUCard
                  key={unit.title}
                  title={unit.title}
                  subtitle={unit.subtitle}
                  image={sbuImages[i]}
                />
              ))}
            </div>

            <button className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-[#0066B3] hover:underline">
              Explore all business units →
            </button>
          </div>

          {/* ── RIGHT: JV + Group Companies ── */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-green-600">
                  Corporate Network
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0A2540]">
                  JV &amp; Group Companies
                </h3>
              </div>
              {/* <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                7 Companies
              </span> */}
            </div>

            {/* 3-col card grid */}
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3">
              {mainCompanies.map((company) => (
                <GroupCard
                  key={company.title}
                  title={company.title}
                  subtitle={company.subtitle}
                  logo={company.logo}
                  type={company.type as 'JV' | 'GROUP'}
                />
              ))}

              {/* Last card spans full row */}
              {lastCompany && (
                <GroupCard
                  key={lastCompany.title}
                  title={lastCompany.title}
                  subtitle={lastCompany.subtitle}
                  logo={lastCompany.logo}
                  type={lastCompany.type as 'JV' | 'GROUP'}
                  wide
                />
              )}
            </div>

            {/* Driving value bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-blue-50 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0066B3]">
                  <svg
                    width="18"
                    height="18"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 21h18M4 21V7l8-4 8 4v14M9 21v-6h6v6" />
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#0A2540]">
                    Driving Value Across the Group
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    Each company brings deep expertise and domain knowledge,
                    strengthening our collective capabilities.
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-1 text-xs font-semibold text-[#0066B3] hover:underline">
                View group structure →
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom stats bar ── */}
        {/* <div className="mt-6 grid grid-cols-2 gap-5 rounded-2xl bg-[#0A2540] px-8 py-7 lg:grid-cols-4">
          {[
            {
              icon: (
                <svg width="18" height="18" fill="none" stroke="white" strokeWidth="1.6" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              ),
              title: 'Diverse Expertise',
              desc: 'Multiple business units and group companies with specialised capabilities.',
            },
            {
              icon: (
                <svg width="18" height="18" fill="none" stroke="white" strokeWidth="1.6" viewBox="0 0 24 24">
                  <path d="M12 22s-8-4-8-10V5l8-3 8 3v7c0 6-8 10-8 10z" />
                </svg>
              ),
              title: 'Proven Legacy',
              desc: '58+ years of industrial experience built on trust and reliability.',
            },
            {
              icon: (
                <svg width="18" height="18" fill="none" stroke="white" strokeWidth="1.6" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
                </svg>
              ),
              title: 'End-to-End Solutions',
              desc: 'Integrated offerings across industries to deliver complete solutions.',
            },
            {
              icon: (
                <svg width="18" height="18" fill="none" stroke="white" strokeWidth="1.6" viewBox="0 0 24 24">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ),
              title: 'Customer Focused',
              desc: 'Committed to long-term partnerships and customer success.',
            },
          ].map((item) => (
            <div key={item.title} className="flex flex-col gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15">
                {item.icon}
              </div>
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="text-[11px] leading-relaxed text-white/55">
                {item.desc}
              </p>
            </div>
          ))}
        </div> */}

      </Container>
    </section>
  );
}