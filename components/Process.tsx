"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/lib/data";
import {
  fadeUp,
  staggerContainer,
  defaultTransition,
  viewportConfig,
} from "@/lib/animations";

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.6], ["0%", "100%"]);

  return (
    <section className="bg-white py-24 lg:py-32">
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
            Our Process
          </h2>
          <p className="mt-4 max-w-2xl font-body text-lg text-black/70">
            A proven framework that turns ideas into exceptional digital products.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative">
          <div className="absolute top-0 left-6 hidden h-full w-px bg-black/10 lg:left-1/2 lg:block lg:-translate-x-px">
            <motion.div
              className="w-full bg-nova-glow"
              style={{ height: lineWidth }}
            />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="space-y-12 lg:space-y-24"
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={fadeUp}
                transition={defaultTransition}
                className={`relative flex flex-col gap-6 lg:flex-row lg:items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="hidden lg:absolute lg:left-1/2 lg:z-10 lg:flex lg:h-10 lg:w-10 lg:-translate-x-1/2 lg:items-center lg:justify-center lg:rounded-full lg:border lg:border-aurora-cyan lg:bg-white">
                  <span className="font-heading text-xs text-aurora-cyan">{step.number}</span>
                </div>

                <div className={`lg:w-1/2 ${index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                  <span className="mb-2 inline-block font-heading text-sm text-aurora-cyan lg:hidden">
                    {step.number}
                  </span>
                  <h3 className="mb-3 font-heading text-2xl text-black">{step.title}</h3>
                  <p className="font-body text-black/70">{step.description}</p>
                </div>

                <div className="hidden lg:block lg:w-1/2" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
