import React from 'react';
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { label: 'About', href: '/' },
    { label: 'Project', href: '/projects/virtual-reality-encounter' },
    { label: 'Blogs', href: '/' },
    { label: 'Contact', href: '#contact', isAnchor: true },
  ];

  const socials = [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'X / Twitter', href: 'https://twitter.com' },
    { label: 'Behance', href: 'https://behance.net' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
  ];

  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col gap-12">
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Brand Col */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link 
              to="/" 
              className="flex items-center hover:opacity-85 transition"
            >
              <img 
                src="/images/logo.png" 
                alt="Agenciy Logo" 
                className="h-5 w-auto object-contain mr-1 filter invert"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <span className="text-xl font-bold tracking-tight text-white">Agenciy<span className="text-neutral-500">.</span></span>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              Redefining interface experiences through high-fidelity craft, spatial design, and fearless execution.
            </p>
          </div>

          {/* Location Col */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-neutral-500" /> Location
            </h4>
            <address className="not-italic text-sm text-neutral-400 leading-relaxed max-w-[200px]">
              1234 Market Street, Suite 500<br />
              San Francisco, CA 94103, US
            </address>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-neutral-500" /> Contact
            </h4>
            <div className="flex flex-col gap-2 text-sm">
              <a 
                href="mailto:info@agenciy.agency" 
                className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1 w-fit"
              >
                info@agenciy.agency
              </a>
              <a 
                href="tel:+14155550132" 
                className="text-neutral-400 hover:text-white transition-colors flex items-center gap-1 w-fit"
              >
                +1 (415) 555-0132
              </a>
            </div>
          </div>

          {/* Links Col */}
          <div className="lg:col-span-1.5 col-span-1 flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
              Links
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {links.map((link, idx) => (
                <li key={idx}>
                  {link.isAnchor ? (
                    <a 
                      href={link.href} 
                      className="text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link 
                      to={link.href} 
                      className="text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Col */}
          <div className="lg:col-span-1.5 col-span-1 flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
              Socials
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {socials.map((soc, idx) => (
                <li key={idx}>
                  <a 
                    href={soc.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-neutral-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    {soc.label} 
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs text-neutral-500">
            © 2025 Agenciy. All Right Reserved
          </p>

          {/* Back to Top */}
          <button
            onClick={handleScrollToTop}
            className="group px-4 py-2 border border-white/5 hover:border-white/20 rounded-full bg-white/[0.02] hover:bg-white/5 text-xs text-neutral-400 hover:text-white transition-all flex items-center gap-2 outline-none focus-visible:ring-1 focus-visible:ring-white/30"
            aria-label="Scroll back to top of the page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
