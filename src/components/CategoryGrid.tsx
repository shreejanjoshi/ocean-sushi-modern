import React from 'react';
import { CATEGORIES } from '@/constants/menu';

export const CategoryGrid = () => {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-4">Onze Categorieën</h2>
          <div className="h-1 w-20 bg-red-700 mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat}
              className="group relative h-32 flex items-center justify-center p-4 bg-zinc-100 border border-zinc-200 hover:border-red-700 transition-all cursor-pointer text-center"
            >
              <span className="text-sm font-bold uppercase tracking-tight group-hover:text-red-700 transition-colors">
                {cat}
              </span>
              <div className="absolute inset-0 bg-red-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
