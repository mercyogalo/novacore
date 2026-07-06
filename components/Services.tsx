"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import {
  fadeUp,
  staggerContainer,
  defaultTransition,
  viewportConfig,
} from "@/lib/animations";

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 lg:py-32">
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
            Our Services
          </h2>
          <p className="mt-4 max-w-2xl font-body text-lg text-black/70">
            End-to-end digital solutions crafted with precision and purpose.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const hoverBorder =
              service.accent === "nova" ? "hover:border-nova-glow" : "hover:border-aurora-cyan";

            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                transition={defaultTransition}
                className={`group rounded-2xl border border-border bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${hoverBorder}`}
              >
                <div className="mb-6 transition-colors duration-300 group-hover:text-nova-glow">
                  <Icon className="h-8 w-8 text-black transition-colors duration-300 group-hover:text-nova-glow" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 font-heading text-xl text-black">{service.title}</h3>
                <p className="font-body text-sm leading-relaxed text-black/70">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
