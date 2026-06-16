"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Animation direction the element enters from. */
  from?: "up" | "down" | "left" | "right";
  as?: "div" | "section" | "li" | "article";
};

const offset = 24;

export function Reveal({ children, className, delay = 0, from = "up", as = "div" }: RevealProps) {
  const reduce = useReducedMotion();

  const initial = reduce
    ? { opacity: 0 }
    : {
        opacity: 0,
        y: from === "up" ? offset : from === "down" ? -offset : 0,
        x: from === "left" ? offset : from === "right" ? -offset : 0,
      };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
