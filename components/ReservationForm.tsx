'use client';
import React from 'react';

const ReservationForm: React.FC = () => {
  return (
    <section id="reservation" className="py-20 bg-brand-sand relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-clay rounded-2xl shadow-xl overflow-hidden relative flex items-center justify-center p-10 py-24 text-white">
          <div className="absolute inset-0 opacity-20">
            <img src="https://picsum.photos/seed/reservation/800/800" className="w-full h-full object-cover" alt="Background" />
          </div>
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h4 className="text-2xl md:text-3xl font-bold mb-6">Need Immediate Assistance?</h4>
            <p className="mb-8 opacity-90 text-lg">Call us directly for urgent bookings, large groups, or special arrangements.</p>
            <a href="tel:+8801771911131" className="text-4xl md:text-6xl font-serif font-bold hover:text-brand-gold transition-colors block mb-12">
              +880 1771-911131
            </a>
            <div className="border-t border-white/20 pt-8 inline-block px-10">
               <p className="font-bold uppercase tracking-widest text-sm mb-2">Opening Hours</p>
               <p className="text-2xl font-serif">Open 24 Hours</p>
               <p className="text-sm opacity-75">Every day of the week</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationForm;