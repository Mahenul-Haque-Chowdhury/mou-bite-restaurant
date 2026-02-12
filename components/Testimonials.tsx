import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-brand-stone text-white relative overflow-hidden">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-brand-gold text-lg font-bold tracking-widest uppercase mb-2">Guest Book</h2>
          <h3 className="text-4xl font-serif font-bold text-white mb-6">Travellers' Tales</h3>
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="flex text-brand-gold">
               {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < 4 ? "currentColor" : "none"} className={i < 4 ? "" : "opacity-50"} />)}
             </div>
             <span className="text-gray-300 font-medium">3.9 Average on Google Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-brand-gold/50 transition-colors">
              <Quote className="text-brand-gold mb-4 opacity-50" size={40} />
              <p className="text-gray-300 mb-6 italic leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <h5 className="font-bold text-white">{review.name}</h5>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">{review.date}</span>
                </div>
                <div className="flex text-brand-gold">
                   {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
           <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="inline-block px-6 py-3 border border-white/30 rounded-full text-sm font-bold hover:bg-white hover:text-brand-stone transition-all">
             Read All 38+ Reviews on Google
           </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;