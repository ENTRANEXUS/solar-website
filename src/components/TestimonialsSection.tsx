import React from 'react';
import { TESTIMONIALS_DATA } from '../data/solarData';
import { Star, ShieldCheck, Quote, CheckCircle2, ThumbsUp, DollarSign } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-20 bg-[#f7f8f7] relative overflow-hidden border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#e2e8e2] rounded-[10px] text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
            <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
            <span>Real Verified Homeowner Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
            Over 14,800+ Roofs Powered by Solara
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            See how our clean solar installations and smart storage systems have helped families and business owners achieve total energy independence.
          </p>

          {/* Aggregate Rating Banner */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-700">
            <div className="flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-[8px] border border-[#e2e8e2] shadow-sm">
              <span className="font-bold text-[#0b1a0b]">Google Reviews</span>
              <div className="flex text-[#f1c232]">
                {'★'.repeat(5)}
              </div>
              <span className="font-bold text-[#1a5d1a] font-mono">4.9 / 5.0</span>
            </div>

            <div className="flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-[8px] border border-[#e2e8e2] shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1a5d1a]" />
              <span className="font-bold text-[#0b1a0b]">BBB A+ Accredited</span>
            </div>

            <div className="flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-[8px] border border-[#e2e8e2] shadow-sm">
              <span className="font-bold text-[#0b1a0b]">SolarReviews</span>
              <span className="text-[#1a5d1a] font-bold">Top Installer 2026</span>
            </div>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_DATA.map((test) => (
            <div
              id={`testimonial-card-${test.id}`}
              key={test.id}
              className="bg-white rounded-[14px] border border-[#e2e8e2] hover:border-[#1a5d1a] p-6 sm:p-7 space-y-4 flex flex-col justify-between transition-all duration-300 shadow-sm text-left relative group"
            >
              <div className="space-y-3">
                {/* Top User Info & Stars */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={test.avatarUrl}
                      alt={test.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#1a5d1a]"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-[#0b1a0b] text-sm sm:text-base">
                          {test.name}
                        </h4>
                        {test.verified && (
                          <span className="bg-[#f1f8f1] text-[#1a5d1a] border border-[#1a5d1a]/30 p-0.5 rounded-full" title="Verified Customer">
                            <CheckCircle2 className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500">
                        {test.role} • {test.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex text-[#f1c232] text-sm">
                    {'★'.repeat(test.rating)}
                  </div>
                </div>

                {/* System Specs Tag */}
                <div className="flex items-center justify-between text-xs bg-[#f7f8f7] p-2.5 rounded-[8px] border border-[#e2e8e2]">
                  <span className="text-[#0b1a0b] font-medium">{test.system}</span>
                  <span className="text-[#1a5d1a] font-bold font-mono flex items-center gap-1">
                    <DollarSign className="w-3 h-3" /> {test.savedMonthly} saved
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#e2e8e2]/60 flex items-center justify-between text-[11px] text-gray-500">
                <span>Verified System Performance</span>
                <span className="font-mono">{test.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
