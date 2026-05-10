import React from 'react';

export const ReservationCTA = () => {
  return (
    <section className="py-24 bg-red-700 text-white text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-6">
          Reserveer uw tafel
        </h2>
        <p className="text-lg mb-10 text-red-100">
          Geniet van een onvergetelijke avond met de beste sushi in Antwerpen.
        </p>
        <button className="px-10 py-4 bg-black text-white font-bold uppercase tracking-wider hover:bg-zinc-900 transition-all transform hover:scale-105">
          Maak een reservatie
        </button>
      </div>
    </section>
  );
};
