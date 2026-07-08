import { ArrowRight, Award, Globe, MapPin, Users } from 'lucide-react';

import heroImage from '@/assets/images/hero/maco_hero.png';

import { Button } from '@/shared/ui/button';
import Container from '@/shared/layout/Container';
import HeroSlider from './HeroSlider';
import { heroSlides } from '@/data/heroSlides';
export default function HeroSection() {
  const stats = [
    {
      icon: Award,
      value: '55+',
      label: 'Years Experience',
    },
    {
      icon: Globe,
      value: '35+',
      label: 'Global Principals',
    },
    {
      icon: Users,
      value: '600+',
      label: 'Employees',
    },

    {
      icon: Globe,
      value: 'Global',
      label: 'Operations',
    },
  ];

  return (
    <section className="overflow-hidden bg-[#FAFBFD] border border-b border-slate-200 ">
      <Container>
        <HeroSlider slides={heroSlides} />
        {/* ================= STATS ================= */}
        <div className="mb-12 mt-8">
          {/* Mobile Auto Slider */}
          {/* Mobile Auto Slider */}
          <div className="overflow-hidden lg:hidden">
            <div className="flex w-max animate-stats-scroll gap-4 py-2">
              {[...stats, ...stats].map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={`${stat.label}-${index}`}
                    className="
            flex
            items-center
            gap-4
            rounded-2xl
            border
            border-slate-200
            bg-white
            px-5
            py-4
            shadow-sm
            flex-shrink-0
            min-w-[220px]
          "
                  >
                    <Icon className="h-8 w-8 text-[#003B7A] shrink-0" />

                    <div>
                      <div className="text-2xl font-bold leading-none text-[#003B7A]">
                        {stat.value}
                      </div>

                      <div className="mt-1 text-sm text-slate-500">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop */}
          <div
            className="
              hidden
              lg:grid
              lg:grid-cols-4
              lg:gap-6
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-8
              shadow-[0_15px_40px_rgba(0,0,0,0.06)]
            "
          >
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="flex items-center justify-center gap-4"
                >
                  <Icon className="h-10 w-10 text-[#003B7A]" />

                  <div>
                    <div className="text-3xl font-bold text-[#003B7A]">
                      {stat.value}
                    </div>

                    <div className="text-sm text-slate-500">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
