import React from 'react';
import { RESTAURANT_DETAILS } from '@/constants/menu';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-3xl w-full py-20">
        <h1 className="text-4xl font-bold uppercase tracking-tighter text-center mb-12">Contacteer Ons</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="p-6 bg-zinc-50 border border-zinc-200">
              <h2 className="font-bold uppercase tracking-tight mb-4 text-red-700">Adres</h2>
              <p className="text-zinc-600">{RESTAURANT_DETAILS.address}</p>
            </div>
            <div className="p-6 bg-zinc-50 border border-zinc-200">
              <h2 className="font-bold uppercase tracking-tight mb-4 text-red-700">Telefoon</h2>
              <p className="text-zinc-600">{RESTAURANT_DETAILS.phone}</p>
            </div>
          </div>

          <div className="h-64 bg-zinc-200 relative flex items-center justify-center text-zinc-500 font-medium uppercase tracking-widest">
            Kaart Mockup
          </div>
        </div>
      </div>
    </div>
  );
}
