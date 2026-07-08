"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/shared/ui/button";
import { steelHeroSlides } from "../data/steelHero";

export default function SteelHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % steelHeroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const slide = steelHeroSlides[current];

  const next = () =>
    setCurrent((prev) => (prev + 1) % steelHeroSlides.length);

  const prev = () =>
    setCurrent((prev) =>
      prev === 0 ? steelHeroSlides.length - 1 : prev - 1
    );

  return (
    <section className="relative overflow-hidden bg-slate-950  py-5">
      <div className="relative h-[260px]">

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 " />

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-550/65 to-slate-950/20" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-between px-8">

          {/* LEFT */}

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + "text"}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-md text-white"
            >
              <h1 className="text-4xl font-bold leading-none">
                {slide.title}
              </h1>

              <h2 className="mt-3 text-xl font-semibold leading-snug">
                {slide.subtitle}
              </h2>

              <p className="mt-4 text-sm leading-6 text-slate-200">
                {slide.description}
              </p>

              <Button
                size="sm"
                className="mt-5 rounded-lg bg-[#0066B3] px-5"
              >
                {slide.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT */}

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + "card"}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="hidden w-80 h-50 rounded-xl border border-white/20 bg-slate-900/70 p-5 text-white backdrop-blur lg:block"
            >
              <h3 className="text-lg font-semibold">
                {slide.cardTitle}
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-300">
                {slide.cardDescription}
              </p>

              <div className="mt-4 space-y-2  flex flex-wrap gap-2">
                {slide.solutions.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                    {item}
                  </div>
                ))}
              </div>

              {/* <button className="mt-5 text-sm font-semibold text-orange-400 hover:text-orange-300">
                Learn More →
              </button> */}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* LEFT */}

        <button
          onClick={prev}
          className="absolute left-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur"
        >
          <ChevronLeft size={18} />
        </button>

        {/* RIGHT */}

        <button
          onClick={next}
          className="absolute right-4 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur"
        >
          <ChevronRight size={18} />
        </button>

        {/* DOTS */}

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {steelHeroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all ${
                current === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}