import React from 'react';
import { ShoppingBag, Search, Menu, X, Sparkles, Cloud } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <a href="#" className="flex items-center gap-2 group">
            <Cloud className="w-8 h-8 text-[#80c3f8] stroke-[1.8] group-hover:scale-105 transition-transform" />
            <span className="text-3xl font-medium tracking-tight text-[#80c3f8] lowercase font-['Plus_Jakarta_Sans',sans-serif]">
              cloudy
            </span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
          <a href="#starter-kit" className="hover:text-blue-600 transition-colors">
            Starter Kit
          </a>
          <a href="#formulas" className="hover:text-blue-600 transition-colors flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            Formulas
          </a>
          <a href="#reviews" className="hover:text-blue-600 transition-colors">
            Reviews
          </a>
          <a href="#faqs" className="hover:text-blue-600 transition-colors">
            FAQs
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition hidden sm:flex"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Cart Icon Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full transition flex items-center gap-2 font-bold text-sm"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <a
            href="#starter-kit"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
          >
            Starter Kit
          </a>
          <a
            href="#formulas"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
          >
            Formulas
          </a>
          <a
            href="#reviews"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
          >
            Reviews & Ratings
          </a>
          <a
            href="#faqs"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
          >
            FAQs
          </a>
        </div>
      )}
    </header>
  );
};
