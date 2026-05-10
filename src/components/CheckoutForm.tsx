"use client";

import React, { useState } from 'react';

interface CheckoutFormProps {
  totalPrice: number;
  minDelivery: number;
  onConfirm: () => void;
}

export const CheckoutForm = ({ totalPrice, minDelivery, onConfirm }: CheckoutFormProps) => {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    street: '',
    houseNumber: '',
    postcode: '',
    city: '',
    time: '',
    orderNotes: '',
    allergyNotes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-8">
      {/* Delivery/Pickup Toggle */}
      <div className="flex bg-zinc-100 p-1 rounded-lg border border-zinc-200 w-fit">
        <button
          onClick={() => setOrderType('delivery')}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all rounded-md ${
            orderType === 'delivery' ? 'bg-black text-white' : 'text-zinc-500 hover:text-zinc-700'
          }`}
        >
          Bezorgen
        </button>
        <button
          onClick={() => setOrderType('pickup')}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all rounded-md ${
            orderType === 'pickup' ? 'bg-black text-white' : 'text-zinc-500 hover:text-zinc-700'
          }`}
        >
          Afhalen
        </button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onConfirm(); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-tighter text-red-700 mb-4">Persoonlijke Informatie</h3>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-zinc-500 uppercase">Volledige Naam</label>
            <input
              required
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
              placeholder="Jan Janssen"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-zinc-500 uppercase">Telefoonnummer</label>
            <input
              required
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
              placeholder="048X XX XX XX"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-zinc-500 uppercase">E-mailadres</label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
              placeholder="jan@example.com"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-tighter text-red-700 mb-4">
            {orderType === 'delivery' ? 'Bezorgadres' : 'Besteldetails'}
          </h3>

          {orderType === 'delivery' ? (
            <>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-zinc-500 uppercase">Straat & Huisnummer</label>
                <input
                  required
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
                  placeholder="Graaf van Egmontstraat 11"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-zinc-500 uppercase">Postcode</label>
                  <input
                    required
                    name="postcode"
                    value={formData.postcode}
                    onChange={handleChange}
                    className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
                    placeholder="2000"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-zinc-500 uppercase">Stad</label>
                  <input
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
                    placeholder="Antwerpen"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="p-4 bg-zinc-100 text-zinc-500 text-xs italic rounded border border-zinc-200">
              Bij afhalen is geen bezorgadres nodig.
            </div>
          )}

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-zinc-500 uppercase">Gewenste Tijd</label>
            <input
              required
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="col-span-full space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-zinc-500 uppercase">Order Notities</label>
            <textarea
              name="orderNotes"
              value={formData.orderNotes}
              onChange={handleChange}
              className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm h-20 resize-none"
              placeholder="Bijv: Deurbel is kapot, graag aanbellen bij buurman."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-zinc-500 uppercase">Allergieën / Dieetwensen</label>
            <textarea
              name="allergyNotes"
              value={formData.allergyNotes}
              onChange={handleChange}
              className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm h-20 resize-none"
              placeholder="Bijv: Geen koriander / allergisch voor pinda's."
            />
          </div>
        </div>

        <div className="col-span-full pt-6">
          <button
            type="submit"
            className="w-full py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-red-700 transition-all transform hover:scale-[1.01]"
          >
            Bestelling bevestigen
          </button>
        </div>
      </form>
    </div>
  );
};
