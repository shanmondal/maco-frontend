import type { JointVenture } from '@/shared/types/joint-venture';

type JointVentureAboutProps = {
  jointVenture: JointVenture;
};

export default function JointVentureAbout({
  jointVenture,
}: JointVentureAboutProps) {
  return (
    <section className="bg-white ">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 lg:py-10  ">
        <div className="">
          {/* Heading */}
          <div className=' w-full flex flex-col '>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f58220]">
              About
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#0b1f3a] sm:text-4xl">
              {jointVenture.about.title}
            </h2>
            
          {/* Description */}
          <div className='mt-4 lg:max-w-[70%]'>
            <p className="text-base leading-8 text-slate-600">
              {jointVenture.about.description}
            </p>
          </div>
          </div>

        </div>
      </div>
    </section>
  );
}