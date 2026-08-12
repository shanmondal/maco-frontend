import Container from '@/shared/layout/Container';
import { Globe, Wrench, ShieldCheck, Award } from 'lucide-react';

const stats = [
  { value: '900+', label: 'Machines Delivered' },
  { value: '600+', label: 'Happy Customers' },
  { value: '2004', label: 'Established' },
  { value: 'Pan India', label: 'Sales & Support' },
];

const whyChoose = [
  {
    icon: Award,
    title: 'Global Brands',
    description:
      'Trusted partner for leading international access equipment manufacturers including Genie, Newpark, Vacuworx and JMG.',
  },
  {
    icon: Wrench,
    title: 'Complete Solutions',
    description:
      'Sales, rental, refurbishment and after-sales support — every stage of your equipment lifecycle, under one roof.',
  },
  {
    icon: Globe,
    title: 'Nationwide Reach',
    description:
      'Reliable equipment supply and technical support across India, wherever your project demands.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety First',
    description:
      'Well-maintained, inspected equipment focused on safe and efficient operations at height.',
  },
];

const partners = ['Genie', 'Newpark', 'Vacuworx', 'JMG', 'Teupen', 'Ruthmann'];

export default function AccessAbout() {
  return (
    <section className="bg-[#F7F9FC] py-20">
      <Container>

        {/* ── Header — matches OrganizationSection / rest of site ── */}
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F58220]">
            About MACO Access
          </span>

          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#F58220]" />

          <h2 className="mt-8 text-4xl font-bold text-[#0A2540] lg:text-5xl">
            Safe Access Solutions
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            Since <strong className="font-semibold text-[#0A2540]">2004</strong>, delivering
            reliable equipment for working at height — with over{' '}
            <strong className="font-semibold text-[#0A2540]">900+ machines</strong> supplied
            and <strong className="font-semibold text-[#0A2540]">600+ satisfied customers</strong>{' '}
            across India.
          </p>
        </div>

        {/* ── Stats row ── */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`
                rounded-2xl p-6 text-center
                ${i === 0
                  ? 'bg-[#0066B3] text-white'
                  : i === 1
                  ? 'bg-[#0A2540] text-white'
                  : 'border border-slate-200 bg-white'
                }
              `}
            >
              <p className={`text-3xl font-bold ${i < 2 ? 'text-white' : 'text-[#0A2540]'}`}>
                {s.value}
              </p>
              <p className={`mt-1 text-sm ${i === 0 ? 'text-blue-200' : i === 1 ? 'text-slate-400' : 'text-slate-500'}`}>
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* ── Body copy + partners ── */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            Partnering with globally recognised brands such as{' '}
            {partners.map((p, i) => (
              <span key={p}>
                <strong className="font-semibold text-[#0A2540]">{p}</strong>
                {i < partners.length - 1 ? ', ' : ''}
              </span>
            ))}
            , we help industries complete projects safely, efficiently and with maximum uptime —
            providing complete solutions including sales, rentals, refurbishment and after-sales
            support across India.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {partners.map((p) => (
              <span
                key={p}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* ── Why Choose — header matches site pattern ── */}
        <div className="mt-16 text-center">
          <p className="text-sm font-semibold text-[#0066B3]">WHY CHOOSE MACO</p>
          <h3 className="mt-1 text-2xl font-bold text-[#0A2540]">
            Trusted expertise, premium equipment and dependable support.
          </h3>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#0066B3]/30 hover:bg-slate-50"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                  <Icon size={20} className="text-[#0066B3]" />
                </div>

                <h4 className="font-semibold text-[#0A2540]">{item.title}</h4>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

      </Container>
    </section>
  );
}