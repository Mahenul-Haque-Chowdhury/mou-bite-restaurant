import React from 'react';
import { HeartHandshake, BadgeCheck, MessageSquare, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Commitment: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-serif font-bold text-brand-clayDark mb-12">Our Commitment to You</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center group">
            <div className="w-16 h-16 bg-brand-sand rounded-full flex items-center justify-center text-brand-clay mb-4 group-hover:scale-110 transition-transform">
              <BadgeCheck size={32} />
            </div>
            <h3 className="font-bold text-lg mb-2 text-brand-stone">Honest Pricing</h3>
            <p className="text-sm text-gray-600 mb-4">No hidden charges. We believe in fair prices for high-quality food, clearly displayed on our menu.</p>
            <a href="#menu" className="text-xs font-bold text-brand-clay hover:text-brand-clayDark uppercase tracking-wide flex items-center">
              Check Menu <ArrowRight size={12} className="ml-1" />
            </a>
          </div>
          
          <div className="flex flex-col items-center group">
            <div className="w-16 h-16 bg-brand-sand rounded-full flex items-center justify-center text-brand-clay mb-4 group-hover:scale-110 transition-transform">
              <HeartHandshake size={32} />
            </div>
            <h3 className="font-bold text-lg mb-2 text-brand-stone">Warm Hospitality</h3>
            <p className="text-sm text-gray-600 mb-4">We treat every guest like family. Our staff is trained to provide respectful and friendly service.</p>
            <a href="#reviews" className="text-xs font-bold text-brand-clay hover:text-brand-clayDark uppercase tracking-wide flex items-center">
              See Reviews <ArrowRight size={12} className="ml-1" />
            </a>
          </div>

          <div className="flex flex-col items-center group">
            <div className="w-16 h-16 bg-brand-sand rounded-full flex items-center justify-center text-brand-clay mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare size={32} />
            </div>
            <h3 className="font-bold text-lg mb-2 text-brand-stone">Open Feedback</h3>
            <p className="text-sm text-gray-600 mb-4">Your voice matters. If something isn't right, tell us immediately, and we will make it right.</p>
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-xs font-bold text-brand-clay hover:text-brand-clayDark uppercase tracking-wide flex items-center">
              Give Feedback <ArrowRight size={12} className="ml-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Commitment;