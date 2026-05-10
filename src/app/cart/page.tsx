"use client";

import React from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { RESTAURANT_DETAILS } from '@/constants/menu';

export default function CartPage() {
  const { cart, totalPrice, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-12 text-center">Uw Bestelling</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-zinc-500 mb-8">Uw winkelmand is nog leeg.</p>
            <Link href="/menu" className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors">
              Ga naar het menu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-white border border-zinc-200">
                  <div>
                    <h3 className="font-bold uppercase tracking-tight">{item.name}</h3>
                    <p className="text-xs text-zinc-500">€{item.price.toFixed(2)} per stuk</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-zinc-300">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 hover:bg-zinc-100">-</button>
                      <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-zinc-100">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-zinc-400 hover:text-red-700 text-xs uppercase font-bold">
                      Verwijder
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-zinc-50 p-6 border border-zinc-200 h-fit sticky top-24">
              <h2 className="font-bold uppercase tracking-tight mb-6">Orderoverzicht</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Subtotaal:</span>
                  <span className="font-medium">€{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Bezorgkosten:</span>
                  <span className="font-medium">€3.50</span>
                </div>
                <div className="border-t border-zinc-300 pt-4 flex justify-between font-bold text-lg">
                  <span>Totaal:</span>
                  <span className="text-red-700">€{(totalPrice + 3.50).toFixed(2)}</span>
                </div>
              </div>

              {totalPrice < RESTAURANT_DETAILS.minDelivery && (
                <div className="mb-6 p-3 bg-red-100 text-red-700 text-[10px] uppercase font-bold text-center rounded">
                  Min. bestelbedrag voor bezorging is €{RESTAURANT_DETAILS.minDelivery}
                </div>
              )}

              <Link
                href="/checkout"
                className="block w-full py-4 bg-black text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
              >
                Afrekenen
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
