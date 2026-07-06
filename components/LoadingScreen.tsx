"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { BRAND } from "@/lib/constants";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 600);
      }
    };

    requestAnimationFrame(tick);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
          <div className="relative mb-10 h-20 w-48">
            <svg
              viewBox="0 0 200 80"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              <rect
                x="10"
                y="10"
                width="180"
                height="60"
                rx="8"
                fill="none"
                stroke={BRAND.colors.novaGlow}
                strokeWidth="2"
                strokeDasharray="500"
                strokeDashoffset={500 - progress * 5}
                style={{ transition: "stroke-dashoffset 0.1s linear" }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{
                opacity: progress > 60 ? 1 : 0,
                filter: progress > 60 ? "blur(0px)" : "blur(8px)",
              }}
              transition={{ duration: 0.4 }}
              className="relative h-full w-full"
            >
              <Image
                src={BRAND.logo}
                alt={BRAND.name}
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-[2px] w-32 overflow-hidden bg-black/10">
              <motion.div
                className="h-full bg-aurora-cyan"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-heading text-sm tabular-nums text-aurora-cyan">
              {progress}%
            </span>
          </div>
    </motion.div>
  );
}
