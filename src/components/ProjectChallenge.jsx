import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ProjectChallenge() {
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
    <section id="challenge" className="w-full py-20 md:py-32 bg-[#050505] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 w-full text-left">
        {/* Section header */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Project Challenge
          </h2>
        </motion.div>
 
        {/* Paragraph Block */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-neutral-400 text-base md:text-lg leading-relaxed"
        >
          <motion.p variants={itemVariants}>
            In an evolving landscape of immersive technology, the brand came to us with a clear vision — to reimagine their virtual reality encounter in a way that not only reflected their core identity but also laid the groundwork for future innovation. Their existing VR experience felt disjointed, lacked narrative cohesion, and struggled to fully engage users on an emotional or interactive level. The challenge was to transform this fragmented environment into a seamless, intuitive journey that could captivate audiences and scale with advancing technology.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
