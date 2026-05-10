"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { CheckoutForm } from '@/components/CheckoutForm';
import { RESTAURANT_DETAILS } from '@/constants/menu';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, totalPrice } = useCart();
  const [success, setSuccess] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center py-20">
          <h1 className="text-3xl font-bold uppercase tracking-tighter mb-6">Uw mand is leeg</h1>
          <p className="text-zinc-500 mb-8">Er staan geen producten in uw winkelmand om af te rekenen.</p>
          <Link href="/menu" className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors">
            Terug naar het menu
          </Link>
        </div>
      </div>
    );
  }

  const handleConfirm = () => {
    setSuccess(true);
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-12 text-center">Afrekenen</h1>

        {success ? (
          <div className="max-w-xl mx-auto text-center py-20 bg-zinc-50 border border-zinc-200 p-12 rounded-lg animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-4">Bedankt voor uw bestelling!</h2>
            <p className="text-zinc-600 mb-8">Uw bestelling is succesvol ontvangen. We gaan direct aan de slag.</p>
            <Link href="/" className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors">
              Terug naar home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Order Summary */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-zinc-50 p-6 border border-zinc-200">
                <h2 className="text-sm font-bold uppercase tracking-tighter mb-6 flex items-center gap-2">
                  <span className="w-1 h-4 bg-red-700"></span>
                  Orderoverzicht
                </h2>
                <div className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-zinc-600">
                        <span className="font-bold text-black">x{item.quantity}</span> {item.name}
                      </span>
                      <span className="font-medium">€{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-zinc-300 pt-4 flex justify-between items-center">
                  <span className="text-sm font-bold uppercase tracking-tight">Totaal:</span>
                  <span className="text-xl font-bold text-red-700">€{totalPrice.toFixed(2)}</span>
                </div>
                {totalPrice < RESTAURANT_DETAILS.minDelivery && (
                  <div className="mt-4 p-3 bg-red-50 text-red-700 text-[10px] uppercase font-bold rounded border border-red-100">
                    Min. bestelbedrag voor bezorging is €{RESTAURANT_DETAILS.minDelivery}
                  </div>
                )}
              </div>
            </div>

            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <CheckoutForm
                totalPrice={totalPrice}
                minDelivery={RESTAURANT_DETAILS.minDelivery}
                onConfirm={handleConfirm}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
