import React from 'react';
import { RESTAURANT_DETAILS } from '@/constants/menu';

export const InfoSection = () => {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tighter mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-red-700"></span>
            Openingstijden
          </h2>
          <div className="space-y-4">
            {RESTAURANT_DETAILS.openingHours.map((item, idx) => (
              <div key={idx} className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">{item.day}</span>
                <span className="font-medium">{item.hours}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tighter mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-red-700"></span>
            Bezorginformatie
          </h2>
          <div className="space-y-4 text-zinc-400">
            <div className="flex justify-between">
              <span>Bezorgzone</span>
              <span className="text-white font-medium">{RESTAURANT_DETAILS.deliveryZone}</span>
            </div>
            <div className="flex justify-between">
              <span>Min. bestelbedrag</span>
              <span className="text-white font-medium">{RESTAURANT_DETAILS.minDelivery}</span>
            </div>
            <div className="flex justify-between">
              <span>Bereidingstijd</span>
              <span className="text-white font-medium">{RESTAURANT_DETAILS.prepTime}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
