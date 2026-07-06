"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { LinkedInIcon, TwitterIcon, GitHubIcon } from "./SocialIcons";
import { BRAND } from "@/lib/constants";
import { fadeUp, defaultTransition, viewportConfig } from "@/lib/animations";

const InlineWidget = dynamic(
  () => import("react-calendly").then((mod) => mod.InlineWidget),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[600px] items-center justify-center rounded-xl border border-border">
        <p className="text-sm text-black/50">Loading scheduler...</p>
      </div>
    ),
  }
);

const socials = [
  { icon: LinkedInIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: TwitterIcon, href: "https://twitter.com", label: "Twitter" },
  { icon: GitHubIcon, href: "https://github.com", label: "GitHub" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUp}
          transition={defaultTransition}
          className="mb-16 max-w-2xl"
        >
          <h2 className="font-heading text-4xl tracking-tight text-black sm:text-5xl lg:text-6xl">
            Let&apos;s talk about your project.
          </h2>
          <p className="mt-4 font-body text-lg text-black/70">
            Book a free 30-minute consultation and let&apos;s map out what you need.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <a
                href="tel:+1234567890"
                className="flex items-center gap-4 text-black transition-colors hover:text-nova-glow"
                data-cursor="button"
              >
                <Phone className="h-5 w-5" strokeWidth={1.5} />
                <span className="font-body">+254 743 264 872</span>
              </a>
              <a
                href="mailto:novacore.softwarecompany@gmail.com"
                className="flex items-center gap-4 text-black transition-colors hover:text-nova-glow"
                data-cursor="button"
              >
                <Mail className="h-5 w-5" strokeWidth={1.5} />
                <span className="font-body">novacore.softwarecompany</span>
              </a>
              <div className="flex items-center gap-4 text-black">
                <MapPin className="h-5 w-5" strokeWidth={1.5} />
                <span className="font-body">Nairobi, Kenya</span>
              </div>
            </div>

            <div className="flex gap-4">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-black transition-all duration-300 hover:border-nova-glow hover:text-nova-glow"
                    aria-label={social.label}
                    data-cursor="button"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <Link
              href={BRAND.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-nova-glow px-8 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-black lg:hidden"
              data-cursor="button"
            >
              Book a Consultation Call
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.2 }}
          >
            <div className="overflow-hidden rounded-xl border border-border">
              <InlineWidget
                url={BRAND.calendlyUrl}
                styles={{ height: "600px", minWidth: "320px" }}
                pageSettings={{
                  backgroundColor: "ffffff",
                  primaryColor: "7c3aed",
                  textColor: "000000",
                }}
              />
            </div>
            <div className="mt-6 hidden lg:block">
              <Link
                href={BRAND.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-nova-glow px-8 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-black"
                data-cursor="button"
              >
                Book a Consultation Call
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
