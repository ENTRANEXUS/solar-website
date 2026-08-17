import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/solarData';
import { PricingPlan } from '../types';
import { 
  Check, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  HelpCircle, 
  DollarSign, 
  Percent, 
  Zap 
} from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [pricingMode, setPricingMode] = useState<'monthly' | 'cash'>('monthly');

  return (
    <section id="pricing" className="py-16 sm:py-20 bg-white relative border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
            <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
            <span>Transparent Turnkey Packages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
            Predictable Pricing with $0-Down Solar Financing
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Replace your ever-increasing utility bill with a low, fixed solar investment. Every plan includes full 25-year equipment, labor, and roof warranties.
          </p>

          {/* Pricing Toggle Mode */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <div className="bg-[#f7f8f7] p-1 rounded-[10px] border border-[#e2e8e2] flex items-center shadow-inner">
              <button
                id="pricing-mode-monthly-btn"
                type="button"
                onClick={() => setPricingMode('monthly')}
                className={`px-4 py-2 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                  pricingMode === 'monthly'
                    ? 'bg-[#1a5d1a] text-white shadow-sm'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                $0-Down Monthly Solar Loan
              </button>
              <button
                id="pricing-mode-cash-btn"
                type="button"
                onClick={() => setPricingMode('cash')}
                className={`px-4 py-2 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                  pricingMode === 'cash'
                    ? 'bg-[#1a5d1a] text-white shadow-sm'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                Cash Purchase (Net after 30% Credit)
              </button>
            </div>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.popular;

            return (
              <div
                id={`pricing-card-${plan.id}`}
                key={plan.id}
                className={`rounded-[14px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative text-left ${
                  isPopular
                    ? 'bg-[#0b1a0b] text-white border-2 border-[#1a5d1a] shadow-lg transform lg:-translate-y-2'
                    : 'bg-[#f7f8f7] border border-[#e2e8e2] text-[#0b1a0b] shadow-sm'
                }`}
              >
                {/* Popular Ribbon */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#f1c232] text-[#0b1a0b] text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-[6px] shadow-sm flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> MOST POPULAR TURNKEY SETUP
                  </div>
                )}

                <div className="space-y-6">
                  {/* Top Titles */}
                  <div className="space-y-1">
                    <h3 className={`text-xl font-bold ${isPopular ? 'text-white' : 'text-[#0b1a0b]'}`}>{plan.name}</h3>
                    <p className={`text-xs ${isPopular ? 'text-gray-300' : 'text-gray-600'}`}>{plan.subtitle}</p>
                    <div className={`pt-2 text-xs font-bold flex items-center gap-1.5 ${isPopular ? 'text-[#f1c232]' : 'text-[#1a5d1a]'}`}>
                      <Zap className="w-3.5 h-3.5" /> {plan.recommendedFor}
                    </div>
                  </div>

                  {/* Price Tag Display */}
                  <div className={`p-4 rounded-[10px] border ${
                    isPopular ? 'bg-white/5 border-white/15' : 'bg-white border-[#e2e8e2]'
                  }`}>
                    {pricingMode === 'monthly' ? (
                      <div>
                        <span className={`text-xs ${isPopular ? 'text-gray-300' : 'text-gray-500'}`}>Estimated $0-Down Loan</span>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className={`text-3xl sm:text-4xl font-extrabold font-mono ${isPopular ? 'text-[#f1c232]' : 'text-[#1a5d1a]'}`}>
                            ${plan.estimatedMonthlyLoan}
                          </span>
                          <span className={`text-xs ${isPopular ? 'text-gray-300' : 'text-gray-500'}`}>/month</span>
                        </div>
                        <div className={`text-[11px] mt-1 font-semibold ${isPopular ? 'text-emerald-300' : 'text-[#1a5d1a]'}`}>
                          Replaces your high electric bill
                        </div>
                      </div>
                    ) : (
                      <div>
                        <span className={`text-xs ${isPopular ? 'text-gray-300' : 'text-gray-500'}`}>Net Investment After 30% Credit</span>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className={`text-3xl sm:text-4xl font-extrabold font-mono ${isPopular ? 'text-[#f1c232]' : 'text-[#1a5d1a]'}`}>
                            ${plan.netPrice.toLocaleString()}
                          </span>
                        </div>
                        <div className={`text-[11px] line-through mt-0.5 font-mono ${isPopular ? 'text-gray-400' : 'text-gray-400'}`}>
                          Gross: ${plan.basePrice.toLocaleString()} (-${plan.federalCreditAmount.toLocaleString()} credit)
                        </div>
                      </div>
                    )}
                  </div>

                  {/* System Hardware Highlights */}
                  <div className={`space-y-2 p-3 rounded-[10px] border text-xs ${
                    isPopular ? 'bg-white/5 border-white/10' : 'bg-white border-[#e2e8e2]'
                  }`}>
                    <div className="flex justify-between">
                      <span className={isPopular ? 'text-gray-300' : 'text-gray-500'}>System Capacity:</span>
                      <span className={`font-bold font-mono ${isPopular ? 'text-white' : 'text-[#0b1a0b]'}`}>{plan.systemSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={isPopular ? 'text-gray-300' : 'text-gray-500'}>Est. Annual Output:</span>
                      <span className={`font-bold font-mono ${isPopular ? 'text-[#f1c232]' : 'text-[#1a5d1a]'}`}>{plan.annualProduction}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5">
                    <span className={`text-xs font-bold uppercase tracking-wider ${isPopular ? 'text-gray-300' : 'text-gray-500'}`}>
                      Package Inclusions:
                    </span>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className={`flex items-start gap-2.5 text-xs ${isPopular ? 'text-gray-200' : 'text-gray-700 font-medium'}`}>
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? 'text-[#f1c232]' : 'text-[#1a5d1a]'}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Button */}
                <div className={`pt-6 mt-6 border-t ${isPopular ? 'border-white/15' : 'border-[#e2e8e2]/60'}`}>
                  <button
                    id={`select-pricing-plan-${plan.id}`}
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className={`w-full py-2.5 rounded-[10px] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98] ${
                      isPopular
                        ? 'bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] shadow-sm'
                        : 'bg-[#1a5d1a] hover:bg-[#144714] text-white shadow-sm'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Incentive Notice Callout */}
        <div className="mt-12 text-center text-xs text-gray-600 max-w-2xl mx-auto flex items-center justify-center gap-2 font-medium">
          <ShieldCheck className="w-4 h-4 text-[#1a5d1a] shrink-0" />
          <span>
            All plans include our 25-Year Performance Guarantee, City Permits, Utility Interconnection, and 24/7 Monitoring App.
          </span>
        </div>

      </div>
    </section>
  );
};
