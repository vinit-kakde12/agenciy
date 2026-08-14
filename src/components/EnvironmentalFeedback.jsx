import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function EnvironmentalFeedback() {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const imageContainerReveal = {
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
      },
    },
  };

  const imageScale = {
    hidden: { scale: shouldReduceMotion ? 1 : 1.1 },
    visible: {
      scale: 1,
      transition: {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="feedback" className="w-full py-20 md:py-32 bg-[#050505] border-t border-white/5">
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
            Real-Time Environmental Feedback
          </h2>
        </motion.div>
 
        {/* Narrative Paragraph */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-neutral-400 text-base md:text-lg leading-relaxed mb-16"
        >
          <p>
            Ensuring real-time environmental feedback was a core focus throughout the development of the virtual reality experience. In immersive spaces, users expect their actions—whether through gaze, gesture, or motion—to instantly influence their surroundings. To meet this expectation, we engineered responsive interaction loops that delivered immediate visual, auditory, and haptic feedback. Dynamic environmental cues—like lighting changes, object animations, and spatial audio—were triggered based on real-time input to reinforce user presence and immersion. We conducted extensive testing across multiple VR platforms and hardware configurations to validate latency, synchronization accuracy, and the consistency of user feedback. Performance optimizations such as lightweight shaders, level-of-detail adjustments, and input prediction algorithms helped maintain fluid responsiveness.
          </p>
        </motion.div>
 
        <motion.div 
          variants={imageContainerReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="w-full relative rounded-3xl md:rounded-[2rem] overflow-hidden border border-white/5 group"
          style={{ aspectRatio: '2452 / 786' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 z-10 pointer-events-none" />
          <motion.img 
            variants={imageScale}
            src="/images/vr-environment.png" 
            alt="Real-Time Spatial Environmental Feedback Arena" 
            className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-102"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
