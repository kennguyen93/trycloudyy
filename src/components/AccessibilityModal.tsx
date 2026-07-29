import React, { useState } from 'react';
import { Accessibility, X, Type, Sun, Volume2, Check } from 'lucide-react';

export const AccessibilityModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState(false);

  const applyTextSize = (size: 'normal' | 'large' | 'xlarge') => {
    setTextSize(size);
    if (size === 'normal') {
      document.documentElement.style.fontSize = '100%';
    } else if (size === 'large') {
      document.documentElement.style.fontSize = '112.5%';
    } else {
      document.documentElement.style.fontSize = '125%';
    }
  };

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
    if (!highContrast) {
      document.body.classList.add('contrast-125');
    } else {
      document.body.classList.remove('contrast-125');
    }
  };

  return (
    <>
      {/* Floating Accessibility Trigger Button (Bottom Right Blue Circle with Person Icon) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-20 z-40 w-12 h-12 rounded-full bg-[#2563eb] hover:bg-blue-700 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 cursor-pointer"
        aria-label="Accessibility options"
      >
        <Accessibility className="w-6 h-6 stroke-[2.2]" />
      </button>

      {/* Accessibility Dialog */}
      {isOpen && (
        <div className="fixed bottom-22 right-20 z-40 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-5 space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
              <Accessibility className="w-5 h-5 text-blue-600" />
              <span>Accessibility Options</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-slate-400 hover:text-slate-800 rounded-lg transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Text Sizing */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Type className="w-4 h-4 text-blue-600" />
              <span>Text Size</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => applyTextSize('normal')}
                className={`py-1.5 rounded-lg transition ${
                  textSize === 'normal' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
                }`}
              >
                100%
              </button>
              <button
                onClick={() => applyTextSize('large')}
                className={`py-1.5 rounded-lg transition ${
                  textSize === 'large' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
                }`}
              >
                115%
              </button>
              <button
                onClick={() => applyTextSize('xlarge')}
                className={`py-1.5 rounded-lg transition ${
                  textSize === 'xlarge' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
                }`}
              >
                125%
              </button>
            </div>
          </div>

          {/* Contrast Toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Enhanced Contrast</span>
            </div>
            <button
              onClick={toggleHighContrast}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                highContrast ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  highContrast ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

        </div>
      )}
    </>
  );
};
