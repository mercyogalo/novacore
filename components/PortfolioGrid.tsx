"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { portfolioProjects } from "@/lib/data";
import PortfolioModal from "./PortfolioModal";
import {
  fadeUp,
  staggerContainer,
  defaultTransition,
  viewportConfig,
} from "@/lib/animations";

export default function PortfolioGrid() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openProject = useCallback((index: number) => setSelectedIndex(index), []);
  const closeProject = useCallback(() => setSelectedIndex(null), []);
  const prevProject = useCallback(() => {
    setSelectedIndex((i) => (i !== null ? (i - 1 + portfolioProjects.length) % portfolioProjects.length : null));
  }, []);
  const nextProject = useCallback(() => {
    setSelectedIndex((i) => (i !== null ? (i + 1) % portfolioProjects.length : null));
  }, []);

  const aspectClasses = {
    tall: "aspect-[3/4]",
    wide: "aspect-[4/3]",
    square: "aspect-square",
  };

  return (
    <section id="portfolio" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
          transition={defaultTransition}
          className="mb-16"
        >
          <h2 className="font-heading text-4xl tracking-tight text-black sm:text-5xl lg:text-6xl">
            Portfolio
          </h2>
          <p className="mt-4 max-w-2xl font-body text-lg text-black/70">
            Selected works that showcase our craft and creativity.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="masonry-grid"
        >
          {portfolioProjects.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              variants={fadeUp}
              transition={defaultTransition}
              className="masonry-item group relative w-full overflow-hidden rounded-xl border border-border text-left"
              onClick={() => openProject(index)}
              data-cursor="image"
            >
              <div className={`relative w-full overflow-hidden ${aspectClasses[project.aspectRatio]}`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/0 p-6 transition-all duration-500 group-hover:bg-black/80">
                  <div className="translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="mb-2 inline-block text-xs text-aurora-cyan">{project.category}</span>
                    <h3 className="font-heading text-xl text-white">{project.title}</h3>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <PortfolioModal
            project={portfolioProjects[selectedIndex]}
            onClose={closeProject}
            onPrev={prevProject}
            onNext={nextProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
