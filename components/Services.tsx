import React from 'react';
import { Clock, Utensils, Zap, Armchair } from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-brand-clay text-lg font-bold tracking-widest uppercase mb-2">Why Stop Here?</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-stone mb-8">
              More Than Just A <br /> Meal Break
            </h3>
            
            <div className="space-y-8">
              {SERVICES.map((service, index) => {
                const Icon = service.icon === 'clock' ? Clock : 
                             service.icon === 'utensils' ? Utensils :
                             service.icon === 'armchair' ? Armchair : Zap;
                return (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 p-3 bg-brand-sand rounded-lg text-brand-clay">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-brand-stone mb-2">{service.title}</h4>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 p-6 bg-brand-clay/10 rounded-lg border-l-4 border-brand-clay">
              <p className="text-brand-clayDark font-medium italic">
                "Whether you are rushing to a meeting or taking a leisurely drive, our quick service ensures you are back on the road satisfied."
              </p>
            </div>
          </div>

          {/* Image Composition */}
          <div className="order-1 lg:order-2 relative">
            <div className="grid grid-cols-1 sm:grid-cols-[3fr_2fr] gap-4">
              <img 
                src="/scene.jpg" 
                alt="Restaurant Ambience" 
                className="rounded-lg shadow-lg w-full h-64 object-cover transform translate-y-0 sm:translate-y-8"
              />
              <img 
                src="/scene2.jpg" 
                alt="Delicious Food" 
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
            </div>
            {/* Decorative Circle */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-brand-sand rounded-full opacity-50 blur-3xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;