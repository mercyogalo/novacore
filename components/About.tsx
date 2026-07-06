"use client";

import { motion } from "framer-motion";
import { aboutStats } from "@/lib/data";
import {
  fadeUp,
  staggerContainer,
  defaultTransition,
  viewportConfig,
} from "@/lib/animations";
import AnimatedCounter from "./AnimatedCounter";

const values = [
  {
    title: "Innovation",
    description: "Pushing boundaries with cutting-edge technology and creative solutions.",
  },
  {
    title: "Excellence",
    description: "Delivering pixel-perfect craftsmanship in every line of code and design.",
  },
  {
    title: "Partnership",
    description: "Building lasting relationships through transparency, trust, and collaboration.",
  },
  {
    title: "Impact",
    description: "Creating digital products that drive measurable business outcomes.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
          transition={defaultTransition}
          className="mb-16 max-w-3xl"
        >
          <h2 className="font-heading text-4xl tracking-tight text-black sm:text-5xl lg:text-6xl">
            About Nova Core
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.p
              variants={fadeUp}
              transition={defaultTransition}
              className="font-body text-lg leading-relaxed text-black/70"
            >
              Founded with a vision to bridge the gap between ambitious ideas and
              exceptional digital execution, Nova Core Technologies has grown into a
              trusted partner for businesses worldwide.
            </motion.p>
            <motion.p
              variants={fadeUp}
              transition={defaultTransition}
              className="font-body text-lg leading-relaxed text-black/70"
            >
              We combine deep technical expertise with refined design sensibility to
              deliver software, websites, and brand experiences that stand out in a
              crowded digital landscape.
            </motion.p>

            <motion.div variants={fadeUp} transition={defaultTransition} className="pt-4">
              <h3 className="mb-2 font-heading text-xl text-black">Mission</h3>
              <p className="font-body text-black/70">
                To engineer digital solutions that empower businesses to thrive in
                tomorrow&apos;s technology landscape.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} transition={defaultTransition}>
              <h3 className="mb-2 font-heading text-xl text-black">Vision</h3>
              <p className="font-body text-black/70">
                To be the premier creative technology agency known for transforming
                bold ideas into world-class digital products.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.h3
              variants={fadeUp}
              transition={defaultTransition}
              className="font-heading text-2xl text-black"
            >
              Core Values
            </motion.h3>
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                transition={defaultTransition}
                className="rounded-xl border border-border p-6 transition-all duration-300 hover:border-nova-glow hover:shadow-lg"
              >
                <h4 className="mb-2 font-heading text-lg text-black">{value.title}</h4>
                <p className="font-body text-sm text-black/70">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="mt-20 grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {aboutStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              transition={defaultTransition}
              className="text-center"
            >
              <div className="font-heading text-4xl text-nova-glow sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 font-body text-sm text-black">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
