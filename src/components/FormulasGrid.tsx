import React from 'react';
import { FORMULAS } from '../data/productData';
import { Moon, Smile, Zap, Flame, Check } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Moon: <Moon className="w-6 h-6" />,
  Smile: <Smile className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Flame: <Flame className="w-6 h-6" />,
};

export const FormulasGrid: React.FC = () => {
  return (
    <section id="formulas" className="py-16 bg-slate-50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-100/80 px-3 py-1 rounded-full border border-blue-200">
            4 Formulas in 1 Kit
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Designed for Every Mood of Your Day
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            From morning focus to deep night sleep, enjoy natural botanical aromatherapy tailored to your lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FORMULAS.map((formula) => (
            <div
              key={formula.id}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Header Icon & Tag */}
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${formula.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                    {iconMap[formula.iconName]}
                  </div>
                  <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${formula.badgeBg}`}>
                    {formula.mood}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-slate-900">{formula.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {formula.description}
                  </p>
                </div>

                {/* Ingredients List */}
                <div className="pt-2">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Key Extracts
                  </div>
                  <ul className="space-y-1.5">
                    {formula.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <Check className={`w-3.5 h-3.5 ${formula.textColor}`} />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                <span>1x Included in Kit</span>
                <span className="text-emerald-600 font-extrabold">0% Nicotine</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
