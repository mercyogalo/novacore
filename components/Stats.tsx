"use client";

import { motion } from "framer-motion";
import { globalStats } from "@/lib/data";
import {
  fadeUp,
  staggerContainer,
  defaultTransition,
  viewportConfig,
} from "@/lib/animations";
import AnimatedCounter from "./AnimatedCounter";

export default function Stats() {
  return (
    <section className="border-y border-border bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {globalStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              transition={defaultTransition}
              className="text-center"
            >
              <div className="font-heading text-4xl text-nova-glow sm:text-5xl lg:text-6xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 font-body text-sm text-black sm:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
