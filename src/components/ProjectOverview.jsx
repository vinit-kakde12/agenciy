import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ProjectOverview() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="overview" className="w-full py-20 md:py-32 bg-[#050505] border-t border-white/5">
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
            Project Overview
          </h2>
        </motion.div>
 
        {/* Paragraphs Stack */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8 text-neutral-400 text-base md:text-lg leading-relaxed"
        >
          <motion.p variants={itemVariants}>
            This project focused on redefining the virtual reality encounter to deliver a more immersive, emotionally engaging, and intuitive user experience. The objective was to craft a seamless blend of storytelling and interaction that would resonate deeply with users and push the boundaries of digital engagement. Collaborating closely with stakeholders, we identified key goals around immersion, accessibility, and performance optimization. From early concept sketches to high-fidelity prototypes, every phase was guided by a commitment to user-centric design and narrative cohesion. Our role was to bridge the gap between technology and emotion by designing a VR experience that was not only visually compelling but also intuitive and impactful. We initiated the process with in-depth discovery sessions and user flow mapping to define key interactions, understand user motivations, and ensure alignment with strategic objectives. This foundation shaped a compelling and cohesive experience from start to finish.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
