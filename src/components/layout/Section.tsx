"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "hero" | "accent";
  animate?: boolean;
}

const sectionVariants = {
  default: "py-16 md:py-24",
  hero: "pt-32 pb-16 md:pt-40 md:pb-24",
  accent: "py-16 md:py-24 bg-gradient-to-r from-[#04A9EE]/5 to-[#0027A3]/5",
};

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export function Section({
  children,
  className,
  id,
  variant = "default",
  animate = true,
}: SectionProps) {
  const MotionSection = animate ? motion.section : "section";

  return (
    <MotionSection
      id={id}
      className={cn(sectionVariants[variant], className)}
      {...(animate && {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, margin: "-100px" },
        variants: containerVariants,
      })}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {children}
      </div>
    </MotionSection>
  );
}
