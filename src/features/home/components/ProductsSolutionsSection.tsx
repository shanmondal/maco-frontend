
"use client";
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import Container from '@/shared/layout/Container';
import { productCategories } from '@/data/productSolutions';
import ProductSolutionCard from './ProductSolutionCard';

export default function ProductsSolutionsSection() {
  const [activeTab, setActiveTab] = useState('drives-transmission');

  const activeCategory =
    productCategories.find((item) => item.id === activeTab) ??
    productCategories[0];

  return (
    <section className="bg-[#F7F9FC] pb-24 pt-5  border boder-b border-slate-200">
      <Container>
        {/* Label */}
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F58220]">
            Products & Solutions
          </span>

          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#F58220]" />
        </div>

        {/* Dynamic Heading */}
        {/* <div className="mx-auto mt-8 max-w-4xl text-center">
          <motion.h2
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-4xl font-bold leading-tight text-[#0A2540] lg:text-6xl"
          >
            {activeCategory.name}
            <br />
            Solutions
          </motion.h2>

          <motion.p
            key={`${activeCategory.id}-desc`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="mx-auto mt-6 max-w-3xl text-lg text-slate-600"
          >
            Explore industry-leading products and technologies from our global
            principals, engineered to deliver reliability, performance and
            efficiency across critical industrial applications.
          </motion.p>
        </div> */}

        {/* Tabs */}
        <div className="mt-12 flex justify-center">
          <div
            className="
              flex
              max-w-full
              overflow-x-auto
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-1
              shadow-sm
              scrollbar-hide
            "
          >
            {productCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`
                  whitespace-nowrap
                  rounded-xl
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  transition-all
                  duration-300
                  ${
                    activeTab === category.id
                      ? 'bg-[#0066B3] text-white shadow-md'
                      : 'text-slate-700 hover:text-[#0066B3]'
                  }
                `}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.3,
            }}
            className="
              mt-12
              grid
              gap-6
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
            "
          >
            {activeCategory.solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 24,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.06,
                  duration: 0.35,
                }}
                className="h-full"
              >
                <ProductSolutionCard
                  title={solution.title}
                  principal={solution.principal}
                  description={solution.description}
                  tags={solution.tags}
                  image={solution.image}
                  logo={solution.logo}
                  slug={solution.slug}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        {/* <div className="mt-14 text-center">
          <button
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#0066B3]
              px-6
              py-3
              font-semibold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:gap-3
              hover:bg-[#00579A]
            "
          >
            View all {activeCategory.name} solutions
            <ArrowRight className="h-4 w-4" />
          </button>
        </div> */}
      </Container>
    </section>
  );
}
