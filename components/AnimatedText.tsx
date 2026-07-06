"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AnimatedTextProps {
  words: readonly string[];
  interval?: number;
}

export default function AnimatedText({ words, interval = 3000 }: AnimatedTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className="relative inline-block h-[1.2em] min-w-[280px] overflow-hidden align-bottom sm:min-w-[360px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          className="absolute left-0 font-heading text-nova-glow"
          initial={{ opacity: 0, y: 30, filter: "blur(8px)", scale: 0.95 }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
          exit={{ opacity: 0, y: -30, filter: "blur(8px)", scale: 1.05 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
