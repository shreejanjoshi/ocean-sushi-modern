"use client";

import React, { useState } from 'react';

interface ReservationFormProps {
  onConfirm: () => void;
}

export const ReservationForm = ({ onConfirm }: ReservationFormProps) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-8 max-w-xl mx-auto">
      <form onSubmit={(e) => { e.preventDefault(); onConfirm(); }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
        <div className="flex flex-col gap-1 md:col-span-2">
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
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-zinc-500 uppercase">Datum</label>
          <input
            required
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-zinc-500 uppercase">Tijd</label>
          <input
            required
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-zinc-500 uppercase">Aantal Personen</label>
          <select
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm bg-white"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 10].map(num => (
              <option key={num} value={num}>{num} Personen</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="text-xs font-medium text-zinc-500 uppercase">Bericht</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="px-3 py-2 border border-zinc-300 focus:border-red-700 outline-none transition-all text-sm h-24 resize-none"
            placeholder="Bijzondere wensen?"
          />
        </div>
        <div className="col-span-full pt-4">
          <button
            type="submit"
            className="w-full py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-red-700 transition-all transform hover:scale-[1.01]"
          >
            Reservatie aanvragen
          </button>
        </div>
      </form>
    </div>
  );
};
