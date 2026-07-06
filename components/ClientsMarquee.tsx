"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { clientLogos } from "@/lib/data";
import { motion } from "framer-motion";
import { fadeUp, defaultTransition, viewportConfig } from "@/lib/animations";

export default function ClientsMarquee() {
  const [paused, setPaused] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const handleLogoClick = useCallback(
    (id: string) => {
      if (selectedId === id) {
        setSelectedId(null);
        setPaused(false);
      } else {
        setSelectedId(id);
        setPaused(true);
      }
    },
    [selectedId]
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as HTMLElement)) {
        setSelectedId(null);
        setPaused(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const logos = [...clientLogos, ...clientLogos];

  const LogoSlot = ({ client, index }: { client: (typeof clientLogos)[0]; index: number }) => {
    const isSelected = selectedId === client.id;
    const isDimmed = selectedId !== null && !isSelected;

    return (
      <button
        type="button"
        className={`relative mx-6 flex h-16 w-36 shrink-0 items-center justify-center rounded-lg border border-border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-nova-glow ${
          isSelected
            ? "border-nova-glow opacity-100"
            : isDimmed
              ? "opacity-30 grayscale"
              : "opacity-60 grayscale hover:opacity-80"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          handleLogoClick(client.id);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleLogoClick(client.id);
          }
        }}
        aria-label={`${client.name} logo`}
        aria-pressed={isSelected}
      >
        {/* TODO: replace with real client logo */}
        <span className="font-heading text-sm text-black">{client.name}</span>
        {isSelected && client.portfolioId && (
          <Link
            href={`#portfolio`}
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-aurora-cyan"
            onClick={(e) => e.stopPropagation()}
          >
            View case study
          </Link>
        )}
      </button>
    );
  };

  return (
    <section className="border-y border-border bg-white py-10">
      <motion.div
        className="mx-auto max-w-7xl px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        variants={fadeUp}
        transition={defaultTransition}
      >
        <p className="mb-8 text-center text-sm text-black">
          <span className="inline-block border-b border-aurora-cyan pb-0.5">
            Trusted by teams we&apos;ve worked with
          </span>
        </p>
      </motion.div>

      <div
        ref={containerRef}
        className="relative overflow-hidden"
        onMouseEnter={() => !selectedId && setPaused(true)}
        onMouseLeave={() => !selectedId && setPaused(false)}
      >
        {reducedMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-4 px-6">
            {clientLogos.map((client, i) => (
              <LogoSlot key={`${client.id}-${i}`} client={client} index={i} />
            ))}
          </div>
        ) : (
          <div
            className={`marquee-track flex w-max items-center ${paused ? "paused" : ""}`}
          >
            {logos.map((client, i) => (
              <LogoSlot key={`${client.id}-${i}`} client={client} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
