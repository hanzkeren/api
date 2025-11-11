"use client";

import { motion } from "framer-motion";
import * as React from "react";

export function AnimatedHeading({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      className="text-3xl font-bold tracking-tight text-white"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.h2>
  );
}

