import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeading({ 
  eyebrow, 
  heading, 
  align = "left", 
  className = "" 
}) {
  const shouldReduceMotion = useReducedMotion();
  
  const containerVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <motion.div 
      className={`flex flex-col gap-3 ${align === "center" ? "items-center text-center" : "items-start text-left"} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {eyebrow && (
        <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 font-semibold">
          {eyebrow}
        </span>
      )}
      {heading && (
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          {heading}
        </h2>
      )}
    </motion.div>
  );
}
