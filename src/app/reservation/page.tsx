"use client";

import React, { useState } from 'react';
import { ReservationForm } from '@/components/ReservationForm';
import { RESTAURANT_DETAILS } from '@/constants/menu';

export default function ReservationPage() {
  const [success, setSuccess] = useState(false);

  const handleConfirm = () => {
    setSuccess(true);
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold uppercase tracking-t own-tighter mb-4">Reservatie</h1>
          <div className="h-1 w-20 bg-red-700 mx-auto"></div>
        </div>

        {success ? (
          <div className="max-w-xl mx-auto text-center py-20 bg-zinc-50 border border-zinc-200 p-12 rounded-lg animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-4">Aanvraag Verstuurd!</h2>
            <p className="text-zinc-600 mb-8">Uw reservatieaanvraag is succesvol verzonden. We nemen zo snel mogelijk contact met u op om de reservering te bevestigen.</p>
            <button
              onClick={() => setSuccess(false)}
              className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
            >
              Nieuwe aanvraag
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2">
              <ReservationForm onConfirm={handleConfirm} />
            </div>

            <div className="lg:col-span-1 space-y-8">
              <div className="p-6 bg-zinc-50 border border-zinc-200">
                <h2 className="text-sm font-bold uppercase tracking-tighter mb-6 text-red-700">Contact details</h2>
                <div className="space-y-4 text-sm">
                  <div className="flex flex-col">
                    <span className="text-zinc-400 uppercase text-[10px] font-bold">Adres</span>
                    <span className="font-medium">{RESTAURANT_DETAILS.address}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-400 uppercase text-[10px] font-bold">Telefoon</span>
                    <span className="font-medium">{RESTAURANT_DETAILS.phone}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-400 uppercase text-[10px] font-bold">Bezorgzone</span>
                    <span className="font-medium">{RESTAURANT_DETAILS.deliveryZone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
