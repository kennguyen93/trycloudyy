import React from 'react';
import { Star, CheckCircle, ThumbsUp } from 'lucide-react';
import { REVIEWS } from '../data/productData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-1 text-black mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-black text-black" />
              ))}
              <span className="ml-2 text-2xl font-black text-slate-900">5.0 / 5.0</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Loved by Over 1 Million Customers
            </h2>
            <p className="text-slate-600 font-medium">
              Based on 20,000+ verified customer reviews worldwide.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="bg-slate-50 border border-slate-200 px-5 py-3 rounded-2xl text-center">
              <span className="block text-2xl font-black text-blue-600">98%</span>
              <span className="text-xs font-bold text-slate-600">Would Recommend</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 px-5 py-3 rounded-2xl text-center">
              <span className="block text-2xl font-black text-emerald-600">100%</span>
              <span className="text-xs font-bold text-slate-600">Nicotine-Free</span>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-4 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-black">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-black text-black" />
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-400">{review.date}</span>
              </div>

              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 text-base">{review.title}</h4>
                <p className="text-slate-700 text-sm leading-relaxed">{review.content}</p>
              </div>

              <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-900 text-sm">{review.author}</span>
                  {review.verified && (
                    <span className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      Verified
                    </span>
                  )}
                </div>

                <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
