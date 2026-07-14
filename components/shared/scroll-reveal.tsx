"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { useScrollInView } from "@/hooks/use-in-view";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}

const directionOffset: Record<
  NonNullable<ScrollRevealProps["direction"]>,
  { x?: number; y?: number }
> = {
  up: { y: 24 },
  left: { x: -32 },
  right: { x: 32 },
  none: {},
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const { ref, inView } = useScrollInView();
  const offset = directionOffset[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
