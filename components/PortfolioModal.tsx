"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { PortfolioProject } from "@/lib/data";

interface PortfolioModalProps {
  project: PortfolioProject;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function PortfolioModal({
  project,
  onClose,
  onPrev,
  onNext,
}: PortfolioModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
          aria-label="Close"
          data-cursor="button"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-video w-full overflow-hidden rounded-xl">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 80vw"
          />
        </div>

        <div className="mt-8 px-2">
          <h3 className="font-heading text-3xl text-white sm:text-4xl">{project.title}</h3>
          <p className="mt-4 font-body leading-relaxed text-white/70">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/20 px-4 py-1.5 text-xs text-nova-glow"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between px-2 pb-4">
          <button
            type="button"
            onClick={onPrev}
            className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-aurora-cyan"
            data-cursor="button"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <button
            type="button"
            onClick={onNext}
            className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-aurora-cyan"
            data-cursor="button"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
