'use client';
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const categories = ['All', 'Rice', 'Curry', 'Bhorta & Veg', 'Dal', 'Snacks'];

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-brand-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-clay text-lg font-bold tracking-widest uppercase mb-2">Our Menu</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-stone mb-6">Authentic Bengali Cuisine</h3>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all border border-brand-clay ${
                activeCategory === category
                  ? 'bg-brand-clay text-white shadow-md'
                  : 'bg-transparent text-brand-clay hover:bg-brand-clay hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid - Text Based */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-6 bg-white p-6 md:p-12 rounded-2xl shadow-xl max-w-5xl mx-auto">
          {filteredItems.map((item) => (
             <div key={item.id} className="flex flex-wrap sm:flex-nowrap justify-between items-start sm:items-center border-b border-gray-100 pb-4 last:border-0 hover:bg-gray-50 p-2 rounded transition-colors group gap-2">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <span className="text-brand-clay/40 font-mono text-sm w-6 flex-shrink-0">
                    {String(item.id).padStart(2, '0')}.
                  </span>
                  <div>
                    <h4 className="font-bold text-lg text-brand-stone font-serif group-hover:text-brand-clay transition-colors">
                      {item.nameEn}
                    </h4>
                    <p className="text-sm text-gray-500 font-medium">
                      {item.nameBn}
                    </p>
                  </div>
                </div>
                <div className="font-bold text-brand-clay text-lg whitespace-nowrap pl-10 sm:pl-0">
                  {item.price}
                </div>
             </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 italic">
            * Prices subject to change based on market availability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
