import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero.jpg" 
          alt="Atmospheric Bangladeshi restaurant setting" 
          className="w-full h-full object-cover animate-fade-in blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/75" />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <span className="block text-brand-gold font-bold tracking-[0.2em] mb-4 text-sm sm:text-base animate-fade-in-up">
          EST. 2025 • MYMENSINGH
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          A Taste of Home on <br /> The Highway
        </h1>
        <p className="text-lg sm:text-xl text-brand-sand mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Your journey’s favourite stop for authentic Bangla flavours. 
          Open 24/7 for weary travellers and food lovers alike.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <a 
            href="#menu" 
            className="px-8 py-4 bg-brand-clay hover:bg-brand-clayDark text-white rounded-md font-bold text-lg transition-all flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl"
          >
            View Our Menu
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#reservation" 
            className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-stone rounded-md font-bold text-lg transition-all shadow-md"
          >
            Book a Table
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;