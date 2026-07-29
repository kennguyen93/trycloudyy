import React from 'react';
import { X, Trash2, Plus, Minus, ShieldCheck, Sparkles, Flame, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalOriginal = items.reduce((acc, item) => acc + item.originalPrice * item.quantity, 0);
  const totalSaved = totalOriginal - subtotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">Your Shopping Bag</h2>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {items.reduce((acc, i) => acc + i.quantity, 0)} items
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Savings & Free Shipping Progress Bar */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3.5 px-5 text-xs font-bold flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>You unlocked FREE Shipping & FREE Gift!</span>
            </div>
            <span className="bg-white/20 px-2 py-0.5 rounded text-[11px]">Saved ${totalSaved.toFixed(2)}</span>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-slate-100">
            {items.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <p className="text-slate-500 font-semibold">Your bag is empty.</p>
                <button
                  onClick={onClose}
                  className="px-5 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex gap-4 items-start">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover bg-blue-500 border border-slate-200"
                  />
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-base">{item.name}</h3>
                        <p className="text-xs font-medium text-slate-500">{item.variant}</p>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-400 hover:text-red-500 transition p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Price display */}
                    <div className="flex items-center gap-2 pt-1">
                      <span className="font-bold text-slate-900 text-base">${item.price.toFixed(2)}</span>
                      <span className="text-xs text-slate-400 line-through">${item.originalPrice.toFixed(2)}</span>
                      <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        40% OFF
                      </span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-3 pt-2">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-l-lg transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-slate-800">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-r-lg transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))
            )}

            {/* Included Free Gift Item */}
            {items.length > 0 && (
              <div className="pt-4 flex items-center gap-3 bg-emerald-50/70 p-3 rounded-xl border border-emerald-200/80">
                <div className="w-10 h-10 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                  GIFT
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">FREE Plant-Powered Diffuser Pouch</span>
                    <span className="text-xs font-extrabold text-emerald-700">$15.00 FREE</span>
                  </div>
                  <p className="text-[11px] text-slate-600">Included automatically with your 40% discount order.</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              <div className="space-y-1.5 text-sm font-semibold text-slate-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Shipping</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between text-slate-900 font-extrabold text-lg pt-2 border-t border-slate-200">
                  <span>Total Due</span>
                  <span className="text-blue-600">${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => alert('Thank you for choosing Cloudy! Proceeding to 256-bit encrypted checkout.')}
                className="w-full py-4 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-extrabold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Checkout Now</span>
                <ShieldCheck className="w-5 h-5 text-white/90" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>30-Day Money-Back Guarantee • 256-Bit SSL Secure</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
