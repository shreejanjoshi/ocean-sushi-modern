import React from 'react';
import Link from 'next/link';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-black text-white border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter uppercase">
          Ocean <span className="text-red-700">Sushi</span>
        </Link>
        <nav className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-wide">
          <Link href="/menu" className="hover:text-red-600 transition-colors">Menu</Link>
          <Link href="/about" className="hover:text-red-600 transition-colors">Over Ons</Link>
          <Link href="/contact" className="hover:text-red-600 transition-colors">Contact</Link>
        </nav>
        <button className="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};
