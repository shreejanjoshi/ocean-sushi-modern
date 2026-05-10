import React from 'react';
import { RESTAURANT_DETAILS } from '@/constants/menu';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-12 justify-between">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold uppercase tracking-tighter">Contacteer Ons</h2>
          <div className="space-y-4 text-zinc-600">
            <div className="flex items-center gap-4">
              <span className="text-red-700 font-bold">Adres:</span>
              <span>{RESTAURANT_DETAILS.address}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-red-700 font-bold">Telefoon:</span>
              <span>{RESTAURANT_DETAILS.phone}</span>
            </div>
          </div>
        </div>
        <div className="flex-1 max-w-md h-64 bg-zinc-200 relative overflow-hidden group">
          <div className="absolute inset-0 flex items-center justify-center text-zinc-500 font-medium uppercase tracking-widest">
            Kaart Locatie (Mockup)
          </div>
          <div className="absolute inset-0 bg-black opacity-10 group-hover:opacity-20 transition-opacity"></div>
        </div>
      </div>
    </section>
  );
};
