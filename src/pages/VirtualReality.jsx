import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectOverview from '../components/ProjectOverview';
import ProjectChallenge from '../components/ProjectChallenge';
import VisualIdentity from '../components/VisualIdentity';
import EnvironmentalFeedback from '../components/EnvironmentalFeedback';
import FAQ from '../components/FAQ';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function VirtualReality() {

  useEffect(() => {
    // Dynmically set document title and meta descriptions for SEO compliance
    document.title = "Virtual Reality Encounter — Creative Digital Experience";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = "An immersive virtual reality case study combining futuristic technology, fearless design, and intuitive digital experiences.";

    // Scroll to top on page mount
    window.scrollTo(0, 0);
  }, []);

  const imageScale = {
    hidden: { scale: 1.12, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen selection:bg-white/20 selection:text-white">
      {/* Sticky/Fixed Navigation */}
      <Navbar />

      <main className="w-full flex flex-col items-center">
        {/* Hero Section */}
        <Hero />

        {/* Project Overview */}
        <ProjectOverview />

        {/* Project Challenge */}
        <ProjectChallenge />

        {/* Visual Identity & Component Architecture */}
        <VisualIdentity />
        {/* Full-Screen Widescreen Project Showcase Image */}
        <section className="w-full bg-[#050505] overflow-hidden my-12 md:my-20">
          <div className="w-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 z-10 pointer-events-none" />
            <motion.img 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={imageScale}
              src="/images/vr-fullwidth.png" 
              alt="Full Screen VR Landscape Architecture" 
              className="w-full h-auto block select-none origin-center"
              loading="lazy"
            />
          </div>
        </section>
        {/* Real-Time Environmental Feedback */}
        <EnvironmentalFeedback />

        {/* FAQ Section */}
        <FAQ />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
