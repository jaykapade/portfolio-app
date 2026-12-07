"use client";

import { motion } from "framer-motion";
import { inView, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
};

/**
 * Page section. The content column is a stagger container: direct children that use
 * a variant from `@/lib/motion` (e.g. SectionHeading, Reveal) animate in one after another.
 */
export function Section({ id, className, contentClassName, children }: SectionProps) {
  return (
    <section id={id} className={cn("relative w-full px-4 py-16 sm:px-8 sm:py-24", className)}>
      <motion.div
        variants={stagger(0.12)}
        {...inView}
        className={cn("mx-auto flex w-full max-w-7xl flex-col items-center", contentClassName)}
      >
        {children}
      </motion.div>
    </section>
  );
}
