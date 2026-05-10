import React from 'react';
import Link from 'next/link';

export const Hero = () => {
  return (
    <section className="relative h-[80vh] flex items-center justify-center bg-black text-white overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1579871494447-1bb Acer-3')] bg-cover bg-center" />
      </div>

      <div className="relative z-20 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 uppercase tracking-tighter leading-tight">
          Premium Sushi <br />
          <span className="text-red-700">in Antwerpen</span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
          Ervaar de perfecte balans van versheid en vakmanschap. De beste sushi en wokgerechten in het hart van Antwerpen.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/menu" className="w-full sm:w-auto px-8 py-4 bg-red-700 hover:bg-red-600 text-white font-bold uppercase tracking-wider transition-all transform hover:scale-105 text-center">
            Online bestellen
          </Link>
          <Link href="/menu" className="w-full sm:w-auto px-8 py-4 bg-white text-black hover:bg-zinc-200 font-bold uppercase tracking-wider transition-all transform hover:scale-105 text-center">
            Menu bekijken
          </Link>
          <Link href="/reservation" className="w-full sm:w-auto px-8 py-4 border border-white text-white hover:bg-white hover:text-black font-bold uppercase tracking-wider transition-all transform hover:scale-105 text-center">
            Reservatie maken
          </Link>
        </div>
      </div>
    </section>
  );
};
