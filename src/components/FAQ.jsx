import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const faqs = [
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope, but most branding or website projects take between 2–4 weeks. Complex apps or platforms may take longer — we’ll always give you a clear timeline upfront."
    },
    {
      question: "Do you offer ongoing support after launch?",
      answer: "Yes, we offer flexible post-launch support and maintenance packages tailored to your product. This includes regular content updates, security patches, ongoing performance optimizations, and feature expansions."
    },
    {
      question: "What if I only need design or development, not both?",
      answer: "We are happy to collaborate on a design-only or development-only basis. However, our end-to-end service ensures the absolute highest visual fidelity and animation quality, as our designers and developers work side-by-side."
    },
    {
      question: "Can you work with my internal team?",
      answer: "Absolutely. We frequently plug into in-house design, product, and engineering teams. We adapt to your project management workflows and communicate regularly via Slack, Figma, and GitHub for seamless integration."
    },
    {
      question: "Do you work with startups or only established companies?",
      answer: "We work with clients of all sizes, from ambitious early-stage startups establishing their first brand presence to well-established enterprises looking to redesign complex platforms and scale interactions."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const revealVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <section id="faqs" className="w-full py-20 md:py-32 bg-[#050505] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 w-full">
        {/* Heading */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="mb-16 text-center flex flex-col items-center gap-6"
        >
          <div className="inline-flex items-center gap-2 bg-[#121212] border border-white/5 px-4 py-1.5 rounded-full text-xs text-neutral-400 font-semibold select-none">
            <span className="w-4 h-4 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-[10px] font-bold">?</span>
            <span>FAQs</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white select-none">
            FAQs
          </h2>
        </motion.div>

        {/* Accordion Wrapper */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col border-t border-white/5 divide-y divide-white/5"
        >
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            
            return (
              <motion.div 
                key={index} 
                variants={revealVariants}
                className="py-4 md:py-6"
              >
                <h3>
                  <button
                    id={`faq-btn-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-2 flex justify-between items-center text-left text-base md:text-lg font-bold text-white hover:text-neutral-300 transition-colors group outline-none focus-visible:ring-1 focus-visible:ring-white/30 rounded-lg px-2"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown 
                      className={`w-5 h-5 text-neutral-500 group-hover:text-white transition-transform duration-300 shrink-0 ml-4 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`} 
                    />
                  </button>
                </h3>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={shouldReduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pb-2 px-2 text-sm md:text-base text-neutral-400 leading-relaxed font-light max-w-3xl">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
