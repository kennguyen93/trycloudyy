import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Wand2,
  Package,
  Star,
  Flame,
  ShieldCheck,
} from 'lucide-react';
import { PRODUCT_DETAILS, PRODUCT_IMAGES } from '../data/productData';
import { motion, AnimatePresence } from 'motion/react';

interface ProductOverviewProps {
  onAddToCart: () => void;
}

export const ProductOverview: React.FC<ProductOverviewProps> = ({ onAddToCart }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % PRODUCT_IMAGES.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + PRODUCT_IMAGES.length) % PRODUCT_IMAGES.length);
  };

  return (
    <section id="starter-kit" className="w-full bg-white py-6 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Product Info & Purchase Options */}
          <div className="flex flex-col space-y-6">
            
            {/* Star Rating & Social Proof */}
            <div className="flex items-center gap-2 text-sm md:text-base font-semibold text-slate-700">
              <div className="flex items-center gap-0.5 text-black">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-black text-black" />
                ))}
              </div>
              <span>
                <strong className="font-bold text-slate-900">{PRODUCT_DETAILS.reviewsCount} 5-Stars</strong>
                <span className="mx-1.5 text-slate-400">|</span>
                <span className="text-slate-600">{PRODUCT_DETAILS.unitsSold} Sold</span>
              </span>
            </div>

            {/* Main Title & Subtitle */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                {PRODUCT_DETAILS.title}
              </h1>
              <p className="text-lg md:text-xl font-medium text-slate-500">
                {PRODUCT_DETAILS.subtitle}
              </p>
            </div>

            {/* Checklist of benefits */}
            <ul className="space-y-3.5 pt-1">
              {PRODUCT_DETAILS.bulletPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-base sm:text-lg font-semibold text-slate-800 leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="w-full h-px bg-slate-200 my-2" />

            {/* CTA Button */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={onAddToCart}
                className="w-full py-4 px-8 bg-[#3b82f6] hover:bg-[#2563eb] active:bg-[#1d4ed8] text-white text-lg font-bold rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Buy Now</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>

              {/* Promo Banner Box */}
              <div className="w-full bg-[#f3f4f6] border border-slate-200/80 rounded-xl p-4 text-center space-y-1">
                <div className="flex items-center justify-center gap-1.5 font-bold text-slate-900 text-base">
                  <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                  <span>{PRODUCT_DETAILS.promoHeader}</span>
                </div>
                <div className="text-sm font-semibold text-slate-700">
                  {PRODUCT_DETAILS.promoSubtext}
                </div>
              </div>
            </div>

            {/* Feature Badges below button */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-center">
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-700">100% Plant-Powered</span>
              </div>

              <div className="flex flex-col items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Wand2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-700">Zero Nicotine</span>
              </div>

              <div className="flex flex-col items-center gap-2 group">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Package className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-700">Fast Shipping</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Hero Image & Slider */}
          <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-square bg-[#0c7ce6] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl flex items-center justify-center select-none group">
            
            {/* Carousel Images with AnimatePresence */}
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImageIndex}
                src={PRODUCT_IMAGES[currentImageIndex].src}
                alt={PRODUCT_IMAGES[currentImageIndex].alt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Left Chevron Arrow */}
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center backdrop-blur-sm transition-all focus:outline-none"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Right Chevron Arrow */}
            <button
              type="button"
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center backdrop-blur-sm transition-all focus:outline-none"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Carousel Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full">
              {PRODUCT_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
