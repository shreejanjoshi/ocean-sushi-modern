import React from 'react';
import { POPULAR_ITEMS } from '@/constants/menu';

export const PopularItems = () => {
  return (
    <section className="py-20 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-4">Populaire Keuzes</h2>
          <div className="h-1 w-20 bg-red-700 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POPULAR_ITEMS.map((item) => (
            <div key={item.id} className="bg-white p-6 border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold uppercase tracking-tight">{item.name}</h3>
                <span className="text-red-700 font-bold">{item.price}</span>
              </div>
              <p className="text-zinc-600 text-sm mb-4">{item.description}</p>
              <div className="inline-block text-[10px] uppercase font-bold tracking-widest text-zinc-400 border border-zinc-300 px-2 py-1">
                {item.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
