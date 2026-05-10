"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { RESTAURANT_DETAILS } from '@/constants/menu';

export const CartPanel = () => {
  const { cart, totalPrice } = useCart();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  if (cart.length === 0) return null;

  const deliveryMinimum = RESTAURANT_DETAILS.minDelivery;
  const missingAmount = deliveryMinimum - totalPrice;

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 border-l border-zinc-200 flex-col animate-in slide-in-from-right duration-300">
        <div className="p-4 border-b border-zinc-200 flex justify-between items-center bg-black text-white">
          <h2 className="font-bold uppercase tracking-tighter">Uw Bestelling</h2>
          <div className="text-xs bg-red-700 px-2 py-1 rounded-full">
            {cart.length} items
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center text-sm border-b border-zinc-100 pb-2">
              <div className="flex flex-col">
                <span className="font-medium uppercase tracking-tight">{item.name}</span>
                <span className="text-zinc-500 text-xs">x{item.quantity}</span>
              </div>
              <span className="font-bold">€{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="p-4 bg-zinc-50 border-t border-zinc-200">
          <div className="flex justify-between mb-2">
            <span className="text-xs uppercase font-medium text-zinc-500">Totaal:</span>
            <span className="text-lg font-bold text-red-700">€{totalPrice.toFixed(2)}</span>
          </div>

          {totalPrice < deliveryMinimum && (
            <p className="text-[10px] text-red-600 font-bold uppercase mb-4">
              Nog €{missingAmount.toFixed(2)} nodig voor gratis bezorging
            </p>
          )}

          <Link
            href="/cart"
            className="block w-full py-3 bg-black text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
          >
            Afrekenen
          </Link>
        </div>
      </div>

      {/* Mobile Bottom Summary */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-zinc-200 shadow-lg animate-in slide-in-from-bottom duration-300">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-zinc-400">Totaal</span>
            <span className="text-lg font-bold text-red-700">€{totalPrice.toFixed(2)}</span>
          </div>
          <Link
            href="/cart"
            className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
          >
            Bekijk Mand ({cart.length})
          </Link>
        </div>
      </div>
    </>
  );
};
