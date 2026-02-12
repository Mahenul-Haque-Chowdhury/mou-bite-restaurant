'use client';
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, CONTACT_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <div className="flex items-center flex-shrink min-w-0 pr-4">
            <a href="#" className="flex items-center gap-0 group min-w-0">
              <img 
                src="/moulogo.png"  
                alt="Mou Bite Logo" 
                className="h-10 sm:h-16 w-auto object-contain transition-transform group-hover:scale-105" 
              />
              <span className={`text-lg sm:text-xl md:text-2xl font-serif font-bold truncate ${isScrolled || isOpen ? 'text-brand-clayDark' : 'text-white'}`}>
                Mou Bite Restaurant
              </span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium tracking-wide hover:text-brand-gold transition-colors ${
                  isScrolled ? 'text-brand-stone' : 'text-brand-sand'
                }`}
              >
                {link.label.toUpperCase()}
              </a>
            ))}
            <a 
              href={`tel:${CONTACT_INFO.phone}`}
              className="bg-brand-clay hover:bg-brand-clayDark text-white px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center flex-shrink-0 ml-4 mr-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${isScrolled || isOpen ? 'text-brand-stone hover:bg-gray-100' : 'text-white hover:bg-white/10'} transition-colors focus:outline-none`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute left-0 right-0 top-full h-auto border-b border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 border-t border-gray-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-brand-stone hover:text-brand-clay hover:bg-brand-sand rounded-md text-center"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 pb-2 flex justify-center">
               <a 
                href={`tel:${CONTACT_INFO.phone}`}
                className="bg-brand-clay w-full text-center text-white px-4 py-3 rounded-md text-base font-bold"
              >
                Call {CONTACT_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;