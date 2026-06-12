import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onBookOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4 text-black' : 'bg-transparent py-6 text-white'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo Left */}
        <a href="#" className={`font-serif text-2xl md:text-3xl font-bold tracking-widest ${scrolled ? 'text-black' : 'text-white'}`}>
          MT <span className="text-gold">SALON</span>
        </a>

        {/* Links Center */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-12">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={e => scrollTo(e, l.href)}
              className={`font-sans text-sm font-medium tracking-wide hover:text-gold transition-colors duration-300 ${scrolled ? 'text-gray-800' : 'text-gray-200'}`}>
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA Right */}
        <div className="hidden lg:flex items-center">
          <button onClick={onBookOpen}
            className={`px-8 py-3 font-sans text-sm font-bold tracking-wider uppercase transition-all duration-300 ${scrolled ? 'bg-black text-white hover:bg-gold hover:text-black' : 'bg-gold text-black hover:bg-white hover:text-black'}`}>
            Book Appointment
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 focus:outline-none">
            {mobileOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 bg-white text-black ${mobileOpen ? 'max-h-screen border-t border-gray-100' : 'max-h-0'}`}>
        <div className="px-6 py-6 flex flex-col space-y-4">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={e => scrollTo(e, l.href)}
              className="block font-sans text-base font-medium tracking-wide hover:text-gold transition-colors py-2 border-b border-gray-100">
              {l.label}
            </a>
          ))}
          <button onClick={() => { setMobileOpen(false); onBookOpen(); }}
            className="w-full mt-6 py-4 bg-gold text-black font-sans text-sm font-bold tracking-wider uppercase">
            Book Appointment
          </button>
        </div>
      </div>
    </nav>
  );
}
