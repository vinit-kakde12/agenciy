import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    
    // If we're not on the main case study page, first navigate to it, then scroll
    if (location.pathname !== '/projects/virtual-reality-encounter') {
      navigate('/projects/virtual-reality-encounter');
      // Delay scrolling slightly to allow page to mount
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Services', sectionId: 'overview' },
    { label: 'About', sectionId: 'challenge' },
    { label: 'Projects', sectionId: 'visual-identity' },
    { label: 'Blog', sectionId: 'feedback' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#050505]/40 backdrop-blur-md py-4 border-b border-white/5' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center hover:opacity-85 transition select-none"
          >
            <span className="font-serif italic text-2xl lowercase tracking-tight text-white">
              agenciy<sup className="not-italic text-neutral-400 ml-0.5 text-base font-sans font-normal">*</sup>
            </span>
          </Link>

          {/* Desktop Nav links - floating center pill */}
          <div className="hidden md:flex items-center bg-[#0d0d0d]/80 border border-white/5 backdrop-blur-md rounded-full px-7 py-2.5 gap-8 shadow-2xl">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.sectionId)}
                className="text-xs font-medium text-neutral-400 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Button */}
          <div className="hidden md:block">
            <button 
              onClick={() => handleNavClick('contact')}
              className="bg-white text-black hover:bg-neutral-200 active:scale-[0.98] transition-all duration-300 px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg"
            >
              Let's Chat! <span className="text-lg leading-none">→</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-white transition"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#050505] pt-28 px-6 flex flex-col justify-start gap-8 md:hidden"
          >
            <div className="flex flex-col gap-6 text-left">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.sectionId)}
                  className="text-2xl font-bold text-neutral-300 hover:text-white tracking-tight border-b border-white/5 pb-4 text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <button 
              onClick={() => handleNavClick('contact')}
              className="w-full py-4 mt-8 bg-white text-black rounded-full font-semibold flex items-center justify-center gap-2 text-base shadow-lg"
            >
              Let's Chat! <span>→</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
