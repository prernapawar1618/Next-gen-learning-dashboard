"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

// Grid layout with smooth animation as tiles appear
export default function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
          },
        },
      }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
    >
      {Array.isArray(children) &&
        children.map((child, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: {
                  type: "spring" as const,
                  stiffness: 300,
                  damping: 30,
                },
              },
            }}
          >
            {child}
          </motion.div>
        ))}
    </motion.section>
  );
}
