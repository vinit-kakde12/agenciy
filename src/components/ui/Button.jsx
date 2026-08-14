import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Button({ 
  children, 
  onClick, 
  type = "button", 
  variant = "primary", 
  className = "",
  disabled = false
}) {
  const shouldReduceMotion = useReducedMotion();

  const baseStyles = "px-6 py-3 rounded-full font-medium transition-colors duration-300 flex items-center justify-center gap-2 text-sm outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-black";
  
  const variants = {
    primary: "bg-white text-black hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-500",
    secondary: "bg-transparent border border-white/10 text-white hover:bg-white hover:text-black hover:border-white disabled:opacity-50",
    subtle: "bg-white/5 border border-white/5 text-neutral-300 hover:bg-white/10 hover:text-white disabled:opacity-30",
  };

  const hoverAnimation = shouldReduceMotion 
    ? {} 
    : { scale: 1.02 };
    
  const tapAnimation = shouldReduceMotion 
    ? {} 
    : { scale: 0.98 };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={disabled ? {} : hoverAnimation}
      whileTap={disabled ? {} : tapAnimation}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      {children}
    </motion.button>
  );
}
