import React from 'react';

export const Footer = () => {
  return (
    <footer className="py-12 bg-black text-zinc-500 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-bold text-white uppercase tracking-tighter">
          Ocean <span className="text-red-700">Sushi</span>
        </div>
        <div className="text-xs text-center md:text-right">
          © {new Date().getFullYear()} Ocean Sushi Antwerpen. <br />
          Alle rechten voorbehouden.
        </div>
      </div>
    </footer>
  );
};
