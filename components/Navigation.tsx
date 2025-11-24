import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled || isOpen 
            ? 'bg-stone-950/90 backdrop-blur-md border-white/5 py-4' 
            : 'bg-transparent border-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="z-50 relative group">
             {/* Text Logo representing sophistication */}
             <span className="font-serif text-2xl md:text-3xl tracking-widest text-white uppercase font-medium">
                Orrenno
             </span>
          </a>

          {/* Desktop/Mobile Menu Trigger */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="z-50 flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-white hover:text-gold-400 transition-colors"
            aria-label="Toggle menu"
          >
            <span className="hidden md:block">{isOpen ? 'Close' : 'Menu'}</span>
            <div className="w-8 h-8 flex items-center justify-center border border-white/20 rounded-full hover:border-gold-400 transition-colors">
               {isOpen ? <X size={14} /> : <Menu size={14} />}
            </div>
          </button>
        </div>
      </header>

      {/* Full Screen Overlay Menu */}
      <div 
        className={`fixed inset-0 bg-stone-950 z-40 flex items-center justify-center transition-all duration-700 cubic-bezier(0.7, 0, 0.3, 1) ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center gap-8 md:gap-12">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-4xl md:text-6xl text-stone-400 hover:text-white transition-all duration-500 transform hover:scale-105 hover:translate-x-2 cursor-pointer relative overflow-hidden group"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <span className="relative z-10">{item.label}</span>
              <span className="absolute bottom-2 left-0 w-full h-[1px] bg-gold-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
            </a>
          ))}
        </nav>
        
        <div className="absolute bottom-12 left-0 right-0 text-center text-stone-500 text-xs tracking-[0.2em] uppercase">
          Seattle • Custom Interiors • European Craft
        </div>
      </div>
    </>
  );
};

export default Navigation;