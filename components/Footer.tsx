import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-stone text-white pt-20 pb-10 border-t border-brand-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/moulogo.png" alt="Mou Bite Logo" className="h-20 w-auto object-contain bg-white rounded-full p-1" />
              <h2 className="text-3xl font-serif font-bold text-white">Mou Bite</h2>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Authentic Bangladeshi roadside eatery providing warmth, comfort, and delicious food to travellers 24/7.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-clay transition-colors"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-clay transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-clay transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-brand-gold uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Menu Highlights</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Buffet & Offers</a></li>
              <li><a href="#reservation" className="hover:text-white transition-colors">Book a Table</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-brand-gold uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex gap-3">
                <MapPin className="flex-shrink-0 text-brand-clay" size={20} />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="flex-shrink-0 text-brand-clay" size={20} />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="flex-shrink-0 text-brand-clay" size={20} />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div className="h-64 md:h-auto rounded-lg overflow-hidden border border-white/10 bg-white/5">
             <iframe 
               src={CONTACT_INFO.mapsLink} 
               width="100%" 
               height="100%" 
               style={{ border: 0, minHeight: '200px' }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Mou Bite Location"
             ></iframe>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Mou Bite Restaurant. All rights reserved. <span className="mx-2 hidden md:inline">|</span> 
            <span className="block md:inline mt-2 md:mt-0">
              Developed by <a href="https://www.grayvally.tech/" target="_blank" rel="noopener noreferrer" className="text-brand-clay hover:text-white transition-colors">GrayVally Software Solutions</a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;