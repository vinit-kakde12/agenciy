import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function VisualIdentity() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };





  return (
    <section id="visual-identity" className="w-full py-20 md:py-32 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 w-full text-left">
        {/* Section header */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Visual Identity & Component Architecture
          </h2>
        </motion.div>

        {/* Narrative Paragraph */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-neutral-400 text-base md:text-lg leading-relaxed mb-10"
        >
          <p>
            Once the strategy was finalized, we moved into the design and development of the virtual reality experience. Our UX process began with low-fidelity spatial sketches and interaction flows to define user movement, engagement points, and environmental hierarchy. After validating core interactions, we advanced to high-fidelity 3D prototypes, focusing on immersive UI elements and tactile feedback. These designs laid the foundation for a cohesive VR design system that seamlessly blended visual storytelling with intuitive user interaction.
          </p>
        </motion.div>

        {/* Checklist */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          {[
            "Precision-Perfect",
            "3D Interface",
            "VR Compatibility"
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                <span className="text-[10px] text-neutral-400">✓</span>
              </div>
              <span className="text-base text-white font-medium">{feature}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
