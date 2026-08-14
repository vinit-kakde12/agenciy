import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const shouldReduceMotion = useReducedMotion();

  const cardReveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const textReveal = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }
    }
  };

  const formReveal = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    // Simulate API request (1.5 seconds delay)
    setTimeout(() => {
      // Simulate success 90% of the time, error 10% (can toggle manually)
      const isSuccess = true; 
      if (isSuccess) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    }, 1500);
  };

  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        
        {/* Unified Capsule Card */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={cardReveal}
          className="w-full relative rounded-[2.5rem] md:rounded-[3.5rem] bg-black border border-white/5 overflow-hidden shadow-2xl p-8 md:p-14 lg:p-20 min-h-[500px]"
        >
          
          {/* Card Background Image (Centered, fully visible) */}
          <div className="absolute inset-0 z-0 opacity-100 select-none pointer-events-none">
            <img 
              src="/images/vr-interface.png" 
              alt="agenciy background wordmark" 
              className="w-full h-full object-fill" 
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Heading text inside the card */}
            <motion.div 
              variants={textReveal}
              className="lg:col-span-5 flex flex-col justify-center text-left"
            >
              <span className="text-white text-5xl md:text-6xl font-bold tracking-tight select-none">
                Let's Talk
              </span>
              <span className="text-[#9e9e9e] text-3xl md:text-4xl lg:text-5xl italic font-serif mt-3 font-light select-none leading-tight">
                Your Next Big Idea
              </span>
            </motion.div>

            {/* Right Column: Form Container */}
            <motion.div 
              variants={formReveal}
              className="lg:col-span-7 w-full"
            >
              <div className="w-full">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center text-center py-10"
                    >
                      <CheckCircle2 className="w-16 h-16 text-white mb-6 stroke-[1.5]" />
                      <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                      <p className="text-neutral-400 text-sm leading-relaxed max-w-sm mb-8">
                        Thank you for reaching out. We have received your inquiry and our creative team will get back to you shortly.
                      </p>
                      <button 
                        onClick={() => setStatus('idle')}
                        className="bg-white text-black hover:bg-neutral-200 active:scale-[0.98] transition-all px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form 
                      key="form"
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      noValidate
                    >
                      <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-semibold border-b border-white/5 pb-4 mb-2">
                        Fill This Form Below
                      </h4>

                      {/* Name Field */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          disabled={status === 'loading'}
                          className={`w-full py-3 bg-transparent border-b text-white outline-none transition-all placeholder:text-neutral-600 text-sm rounded-none ${
                            errors.name 
                              ? 'border-red-500/50 focus:border-red-500' 
                              : 'border-white/10 focus:border-white'
                          }`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email Field */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                          Your Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          disabled={status === 'loading'}
                          className={`w-full py-3 bg-transparent border-b text-white outline-none transition-all placeholder:text-neutral-600 text-sm rounded-none ${
                            errors.email 
                              ? 'border-red-500/50 focus:border-red-500' 
                              : 'border-white/10 focus:border-white'
                          }`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Message Field */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                          More About The Project
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          disabled={status === 'loading'}
                          rows="3"
                          className={`w-full py-3 bg-transparent border-b text-white outline-none transition-all resize-none placeholder:text-neutral-600 text-sm rounded-none ${
                            errors.message 
                              ? 'border-red-500/50 focus:border-red-500' 
                              : 'border-white/10 focus:border-white'
                          }`}
                          placeholder="Tell us about your goals, timeline, and scope..."
                        />
                        {errors.message && (
                          <span className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                          </span>
                        )}
                      </div>

                      {/* General Error Message */}
                      {status === 'error' && (
                        <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>An error occurred while sending. Please try again.</span>
                        </div>
                      )}

                      {/* Submit Button */}
                      <button 
                        type="submit" 
                        disabled={status === 'loading'}
                        className="bg-white text-black hover:bg-neutral-200 active:scale-[0.98] transition-all duration-300 w-full py-3.5 mt-4 rounded-full text-sm font-semibold flex items-center justify-center gap-2 shadow-lg"
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-black" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
