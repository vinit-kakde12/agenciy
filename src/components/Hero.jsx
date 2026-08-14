import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const titleVariants = {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 40,
      scale: shouldReduceMotion ? 1 : 0.94
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // Mask reveal for image container
  const containerReveal = {
    hidden: { 
      clipPath: shouldReduceMotion ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      y: shouldReduceMotion ? 0 : 50,
      opacity: shouldReduceMotion ? 1 : 0
    },
    visible: {
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.3
      },
    },
  };

  // Opposing scale transition on inner image
  const imageScale = {
    hidden: { scale: shouldReduceMotion ? 1 : 1.1 },
    visible: {
      scale: 1,
      transition: {
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.3
      },
    },
  };

  return (
    <section className="relative w-full pt-32 pb-16 md:pt-40 md:pb-24 bg-[#050505] flex flex-col items-center">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center">
        
        {/* Asymmetric Editorial Header Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end w-full mb-16 md:mb-24 text-left"
        >
          {/* Left: Heading */}
          <motion.div 
            variants={titleVariants}
            className="lg:col-span-8 origin-left"
          >
            <h1 className="text-6xl sm:text-8xl md:text-[9rem] lg:text-[10rem] font-bold tracking-tight text-white leading-[0.9] select-none">
              Virtual Reality
            </h1>
          </motion.div>

          {/* Right: Subtitle */}
          <motion.div 
            variants={textVariants}
            className="lg:col-span-4 lg:pb-2"
          >
            <p className="text-lg md:text-xl text-white font-normal leading-relaxed max-w-sm">
              Futuristic tech meets fearless design — branding for <span className="text-neutral-500">the next-gen AR headset.</span>
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerReveal}
          initial="hidden"
          animate="visible"
          className="w-full relative rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl group max-w-7xl mx-auto"
          style={{ aspectRatio: '1360 / 860' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none" />
          
          <motion.img
            variants={imageScale}
            src="/images/vr-hero.png"
            alt="Futuristic Virtual Reality Headset Case Study"
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] select-none"
            loading="eager"
          />
        </motion.div>
      </div>
    </section>
  );
}
