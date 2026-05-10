"use client";

import React from 'react';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
  };
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { cart, addToCart, updateQuantity } = useCart();
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div className="group bg-white border border-zinc-200 p-4 hover:border-red-700 transition-all flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start gap-4 mb-2">
          <h3 className="font-bold uppercase tracking-tight text-sm md:text-base">{product.name}</h3>
          <span className="text-red-700 font-bold text-sm md:text-base">€{product.price.toFixed(2)}</span>
        </div>
        <p className="text-zinc-500 text-xs mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </div>

      <div className="mt-auto">
        {cartItem ? (
          <div className="flex items-center justify-between bg-zinc-100 rounded-md p-1 border border-zinc-300">
            <button
              onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center bg-white border border-zinc-300 hover:bg-zinc-200 transition-colors text-black font-bold"
            >
              -
            </button>
            <span className="text-sm font-bold">{cartItem.quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center bg-white border border-zinc-300 hover:bg-zinc-200 transition-colors text-black font-bold"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(product)}
            className="w-full py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
          >
            Toevoegen
          </button>
        )}
      </div>
    </div>
  );
};
