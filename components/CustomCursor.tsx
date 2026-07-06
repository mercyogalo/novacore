"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "button" | "image";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const dotX = useSpring(mouseX, springConfig);
  const dotY = useSpring(mouseY, springConfig);
  const ringX = useSpring(mouseX, { damping: 20, stiffness: 150, mass: 0.8 });
  const ringY = useSpring(mouseY, { damping: 20, stiffness: 150, mass: 0.8 });

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    },
    [mouseX, mouseY, visible]
  );

  useEffect(() => {
    setMounted(true);
    const touch = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(touch);
    if (touch) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => handleMouseMove(e);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-cursor='button']")) {
        setVariant("button");
      } else if (target.closest("[data-cursor='image']")) {
        setVariant("image");
      } else {
        setVariant("default");
      }
    };

    document.addEventListener("mouseover", handleOver);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseover", handleOver);
    };
  }, [handleMouseMove]);

  if (!mounted || isTouch) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10000] hidden lg:block"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0, scale: variant === "button" ? 1.5 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <div className="h-2 w-2 rounded-full bg-nova-glow" />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:block"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? 1 : 0,
          width: variant === "button" ? 56 : variant === "image" ? 0 : 40,
          height: variant === "button" ? 56 : variant === "image" ? 0 : 40,
        }}
        transition={{ duration: 0.2 }}
      >
        {variant === "image" ? (
          <div className="rounded-full bg-black px-3 py-1.5 text-[10px] font-medium tracking-wider text-white whitespace-nowrap">
            VIEW PROJECT
          </div>
        ) : (
          <div className="h-full w-full rounded-full border border-black bg-transparent" />
        )}
      </motion.div>
    </>
  );
}
