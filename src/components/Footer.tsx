import React from 'react';
import { ShieldCheck, Truck, RefreshCw, Lock, Cloud } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-xs sm:text-sm select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Guarantees */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-slate-800 text-slate-300">
          <div className="flex items-center gap-3">
            <Truck className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">FREE Express Shipping</h4>
              <p className="text-xs text-slate-400">On all starter kit orders</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <RefreshCw className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">30-Day Guarantee</h4>
              <p className="text-xs text-slate-400">100% Risk-free returns</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">Plant-Powered</h4>
              <p className="text-xs text-slate-400">0% Nicotine & Tobacco</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">Secure Checkout</h4>
              <p className="text-xs text-slate-400">256-Bit SSL Encryption</p>
            </div>
          </div>
        </div>

        {/* Footer Links & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Cloud className="w-7 h-7 text-[#80c3f8] stroke-[1.8]" />
            <span className="text-2xl font-medium tracking-tight text-[#80c3f8] lowercase">cloudy</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-semibold text-slate-400">
            <a href="#starter-kit" className="hover:text-white transition">Starter Kit</a>
            <a href="#formulas" className="hover:text-white transition">Formulas</a>
            <a href="#reviews" className="hover:text-white transition">Reviews</a>
            <a href="#faqs" className="hover:text-white transition">FAQs</a>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Cloudy Inc. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};
