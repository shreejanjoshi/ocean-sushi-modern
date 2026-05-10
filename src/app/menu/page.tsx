"use client";

import React, { useState, useMemo } from 'react';
import { CATEGORIES, PRODUCTS } from '@/constants/menu';
import { ProductCard } from '@/components/ProductCard';
import { CartPanel } from '@/components/CartPanel';

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-black text-white py-8 px-4 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold uppercase tracking-tighter mb-2">Online Bestellen</h1>
            <div className="flex items-center gap-3 text-zinc-400 text-xs uppercase font-medium">
              <span>📍 2000 Antwerpen</span>
              <span className="text-zinc-700">|</span>
              <span>⏱️ 45 min bereiding</span>
            </div>
          </div>

          {/* Order Type Toggle */}
          <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800 w-fit">
            <button
              onClick={() => setOrderType('delivery')}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-all rounded-md ${
                orderType === 'delivery' ? 'bg-red-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Bezorgen
            </button>
            <button
              onClick={() => setOrderType('pickup')}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-all rounded-md ${
                orderType === 'pickup' ? 'bg-red-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Afhalen
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-12 max-w-xl mx-auto relative">
          <input
            type="text"
            placeholder="Zoek sushi, wok of dranken..."
            className="w-full px-4 py-3 bg-zinc-100 border border-zinc-200 text-sm focus:outline-none focus:border-red-700 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Sticky Category Navigation */}
        <div className="sticky top-16 z-40 bg-white py-4 mb-8">
          <div className="flex overflow-x-auto no-scrollbar gap-3 pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-full ${
                  selectedCategory === cat
                    ? 'bg-red-700 text-white shadow-md'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-8">
          {/* Main Products Area */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6 border-b border-zinc-100 pb-4">
              <h2 className="text-xl font-bold uppercase tracking-tight">{selectedCategory}</h2>
              <span className="text-xs text-zinc-400 font-medium">{filteredProducts.length} producten</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center text-zinc-400 italic">
                  Geen producten gevonden in deze categorie.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <CartPanel />
    </div>
  );
}
