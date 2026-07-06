"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { BRAND, ROTATING_TEXT } from "@/lib/constants";
import { fadeUp, defaultTransition } from "@/lib/animations";
import AnimatedText from "./AnimatedText";
import HeroAnimation from "./HeroAnimation";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-white pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <motion.h1
            className="font-heading text-4xl leading-[1.1] tracking-tight text-black sm:text-5xl lg:text-6xl xl:text-7xl"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.4 }}
          >
            {BRAND.tagline}
          </motion.h1>

          <motion.div
            className="font-heading text-xl sm:text-2xl lg:text-3xl"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.55 }}
          >
            <AnimatedText words={ROTATING_TEXT} />
          </motion.div>

          <motion.p
            className="max-w-lg font-body text-base leading-relaxed text-black/70 sm:text-lg"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.7 }}
          >
            Nova Core Technologies crafts premium digital experiences — from custom
            software and payment integrations to stunning web platforms and brand
            identities that drive real business growth.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 pt-2"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.85 }}
          >
            <Link
              href="#contact"
              className="inline-flex rounded-full bg-nova-glow px-8 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-black"
              data-cursor="button"
            >
              Start a Project
            </Link>
            <Link
              href="#portfolio"
              className="inline-flex rounded-full border border-black px-8 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:border-aurora-cyan hover:text-aurora-cyan"
              data-cursor="button"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative h-[50vh] w-full lg:h-[70vh]"
          initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ ...defaultTransition, delay: 0.5 }}
        >
          <div className="absolute inset-0 rounded-2xl border border-border">
            <HeroAnimation />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="text-xs tracking-widest text-black/50 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-black transition-colors duration-300 hover:text-nova-glow" />
        </motion.div>
      </motion.div>
    </section>
  );
}
