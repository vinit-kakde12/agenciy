import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Shield, Zap, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-white/20 selection:text-white">
      {/* Header */}
      <header className="px-6 py-6 border-b border-white/5 flex justify-between items-center max-w-7xl mx-auto w-full">
        <Link to="/" className="text-xl font-bold tracking-tight text-white hover:opacity-80 transition">
          Agenciy<span className="text-neutral-500">.</span>
        </Link>
        <Link 
          to="/projects/virtual-reality-encounter"
          className="text-sm px-4 py-2 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
        >
          View Case Study <ArrowUpRight className="w-4 h-4" />
        </Link>
      </header>

      {/* Hero content */}
      <main className="max-w-4xl mx-auto px-6 py-20 flex-grow flex flex-col justify-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-neutral-400 mb-8 self-center animate-fade-in">
          <Sparkles className="w-3.5 h-3.5 text-neutral-200" /> Premium Agency Template
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight animate-fade-up">
          We shape digital <br />
          <span className="bg-gradient-to-r from-neutral-400 via-white to-neutral-400 bg-clip-text text-transparent">
            experiences that matter.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>
          We partner with ambitious brands to design, build, and scale exceptional digital products. Explore our featured virtual reality case study below.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <Link 
            to="/projects/virtual-reality-encounter"
            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
          >
            Virtual Reality Encounter <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 text-left border-t border-white/5 pt-16">
          <div>
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5 text-neutral-200" />
            </div>
            <h3 className="text-lg font-bold mb-2">High Performance</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Optimized architectures, fluid loading, and smooth GPU-accelerated animations built on React and Vite.
            </p>
          </div>
          <div>
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <Shield className="w-5 h-5 text-neutral-200" />
            </div>
            <h3 className="text-lg font-bold mb-2">Accessible Design</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Designed with strict semantic standards, responsive scaling, ARIA support, and keyboard layouts.
            </p>
          </div>
          <div>
            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5 text-neutral-200" />
            </div>
            <h3 className="text-lg font-bold mb-2">Immersive Visuals</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Cinematic product styling, elegant typography, curated color systems, and interactive micro-details.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-xs text-neutral-500 max-w-7xl mx-auto w-full px-6">
        <p>© 2025 Agenciy. All Right Reserved</p>
      </footer>
    </div>
  );
}
