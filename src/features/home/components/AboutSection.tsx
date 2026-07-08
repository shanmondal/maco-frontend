import { ArrowRight } from 'lucide-react';

import Container from '@/shared/layout/Container';
import { Button } from '@/shared/ui/button';

import aboutImage from '@/assets/images/about/maco_home_about.png';
import Image from 'next/image';

export default function AboutSection() {
  const tags = [
    '35+ Global Principals',
    '600+ Employees',
    'Pan India Presence',
    'Project Execution',
  ];

  return (
    <section className="bg-[#F5F8FC] py-20 lg:py-2">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[55%_45%]">
          {/* Image */}
          <div className="relative">
            <Image
              src={aboutImage}
              alt="About MACO Corporation"
              className="
              h-full
                lg:w-[1200px]
                w-full
                max-w-[720px]
                object-contain
                mx-auto
              "
            />
          </div>

          {/* Content */}
          <div className='bg-[#F5F8FC] z-10'>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F58220]">
              About MACO Corporation
            </span>

            <div className="mt-3 h-1 w-12 rounded-full bg-[#F58220]" />

            <h2
              className="
                mt-6
                max-w-xl
                text-4xl
                font-bold
                leading-tight
                text-[#0A2540]
                lg:text-5xl
              "
            >
              Building Industrial Partnerships Since 1967
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              MACO Corporation is a leading industrial solutions company
              representing world-class global principals across steel,
              mining, energy, infrastructure and access industries.
            </p>

            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              We deliver products, engineering solutions, rentals,
              project execution and technical services that support
              critical industries across India.
            </p>

            {/* Pills */}
            <div className="mt-6 flex flex-wrap gap-3">
              {tags.map((tag) => (
                <div
                  key={tag}
                  className="
                    rounded-full
                    bg-[#F7F9FC]
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-slate-700
                  "
                >
                  {tag}
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="
                mt-8
                h-14
                rounded-xl
                bg-[#0066B3]
                px-8
                text-base
                font-semibold
                hover:bg-[#00589c]
                text-white
              "
            >
              Discover Our Story
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}