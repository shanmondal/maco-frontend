"use client";


import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import HeroSlide from './HeroSlide';
import { StaticImageData } from 'next/image';
type Hero = {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: StaticImageData;
  primaryButton: string;
  secondaryButton: string;
};

type HeroSliderProps = {
  slides: Hero[];
};

export default function HeroSlider({ slides }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: -40,
          }}
          transition={{
            duration: 0.6,
            ease: 'easeInOut',
          }}
        >
          <HeroSlide {...slides[current]} />
        </motion.div>
      </AnimatePresence>

      {/* Desktop Arrows */}
      {/* <button
        onClick={prevSlide}
        className="
          absolute
          left-4
          top-1/2
          hidden
          -translate-y-1/2
          rounded-full
          border
          border-slate-200
          bg-white/90
          p-3
          shadow-lg
          transition
          hover:bg-white
          lg:flex
        "
      >
        <ChevronLeft className="h-5 w-5 text-[#003B7A]" />
      </button>

      <button
        onClick={nextSlide}
        className="
          absolute
          right-4
          top-1/2
          hidden
          -translate-y-1/2
          rounded-full
          border
          border-slate-200
          bg-white/90
          p-3
          shadow-lg
          transition
          hover:bg-white
          lg:flex
        "
      >
        <ChevronRight className="h-5 w-5 text-[#003B7A]" />
      </button> */}

      {/* Dots */}
      <div
        className="
          absolute
          bottom-6
          left-1/2
          z-20
          flex
          -translate-x-1/2
          gap-2
        "
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`
              h-2.5
              rounded-full
              transition-all
              duration-300
              ${
                current === index
                  ? 'w-8 bg-[#003B7A]'
                  : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}
