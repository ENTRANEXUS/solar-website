import React from 'react';
import { BENEFITS_LIST } from '../data/solarData';
import { 
  DollarSign, 
  BadgePercent, 
  TrendingUp, 
  ShieldCheck, 
  Leaf, 
  Award, 
  Check, 
  X as XIcon, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface BenefitsSectionProps {
  onOpenQuoteModal: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onOpenQuoteModal }) => {
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case 'DollarSign':
        return <DollarSign className="w-5 h-5" />;
      case 'BadgePercent':
        return <BadgePercent className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Leaf':
        return <Leaf className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="benefits" className="py-16 sm:py-20 bg-white relative border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f7f8f7] border border-[#e2e8e2] rounded-sm text-[#1a5d1a] text-xs font-bold uppercase tracking-widest">
            <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
            <span>Maximum Financial & Environmental Yield</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
            Why Solar Energy is the Smartest Investment in 2026
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Transitioning to solar is not just about environmental responsibility—it is one of the highest-yielding financial assets you can add to your real estate portfolio.
          </p>
        </div>

        {/* Asymmetrical Editorial Benefits Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 items-stretch">
          
          {/* Left Column: Featured Major Financial Anchor Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#0b1a0b] text-white rounded-[14px] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden border border-[#1a5d1a]/30 shadow-md text-left">
            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[#f1c232] flex items-center gap-1.5">
                  <BadgePercent className="w-4 h-4 text-[#f1c232]" />
                  Financial Multiplier
                </span>
                <span className="text-[11px] font-mono bg-[#1a5d1a] text-white px-2.5 py-0.5 rounded-[6px] font-bold">
                  2026 IRA Act
                </span>
              </div>

              <div>
                <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                  85% <span className="text-[#f1c232] text-3xl font-sans">Off</span>
                </div>
                <div className="text-xs uppercase font-bold tracking-wider text-gray-300 mt-1">
                  Average Monthly Utility Bill Reduction
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                Under Section 25D of the Internal Revenue Code, deduct 30% of your total solar & battery storage installation directly from federal tax liabilities with no dollar cap.
              </p>

              {/* Stat Callout Pills */}
              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Direct Tax Deduction</span>
                  <span className="text-[#f1c232] font-bold font-mono">30% Federal Credit</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Typical 25-Yr Net Gain</span>
                  <span className="text-white font-bold font-mono">$60,000 - $110,000+</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Financing Entry</span>
                  <span className="text-emerald-400 font-bold">$0 Down Fixed Loan</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-gray-400">Guaranteed by 25-Yr Power Yield</span>
              <button
                onClick={onOpenQuoteModal}
                className="text-xs font-bold text-[#f1c232] hover:text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Calculate Your Credit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: 4 Staggered Feature Cards (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                id: 'benefit-property',
                stat: '+4.1%',
                statLabel: 'Home Equity Boost',
                title: 'Instant Property Valuation Premium',
                desc: 'Studies from Berkeley Lab and Zillow demonstrate solar homes sell 20% faster at an average 4.1% price premium with zero property tax increases.',
                tag: 'Real Estate'
              },
              {
                id: 'benefit-blackout',
                stat: '<10ms',
                statLabel: 'Automatic Transfer',
                title: '24/7 Grid Blackout Immunity',
                desc: 'Paired with Solara PowerVault LFP batteries, your home seamlessly stays powered during regional grid collapses, severe storms, and heatwaves.',
                tag: 'Resilience'
              },
              {
                id: 'benefit-carbon',
                stat: '190 Tons',
                statLabel: 'Lifetime CO2 Offset',
                title: 'Zero-Emission Ecological Impact',
                desc: 'A single 10kW residential solar array offsets over 190 metric tons of carbon emissions over 25 years—equivalent to planting over 4,500 trees.',
                tag: 'Sustainability'
              },
              {
                id: 'benefit-warranty',
                stat: '25 Yrs',
                statLabel: 'Linear Performance',
                title: 'Triple-Guard Warranty Protection',
                desc: 'All-inclusive protection covering Tier-1 module degradation (guaranteed >92% at Year 25), inverters, labor, and roof watertightness.',
                tag: 'Guarantee'
              }
            ].map((item, idx) => (
              <div
                key={item.id}
                className="bg-[#f7f8f7] rounded-[12px] border border-[#e2e8e2] p-5 flex flex-col justify-between hover:border-[#1a5d1a] transition-all text-left group shadow-sm"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-gray-500 bg-white px-2 py-0.5 rounded-[6px] border border-[#e2e8e2]">
                      {item.tag}
                    </span>
                    <span className="text-lg font-black text-[#1a5d1a] font-mono group-hover:text-[#0b1a0b] transition-colors">
                      {item.stat}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0b1a0b] group-hover:text-[#1a5d1a] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e2e8e2]/60 flex items-center justify-between text-[11px] text-gray-500">
                  <span className="font-semibold text-gray-700">{item.statLabel}</span>
                  <span className="text-[#1a5d1a] font-bold">Verified</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Before vs After Solar Comparison Card */}
        <div className="bg-[#f7f8f7] border border-[#e2e8e2] rounded-[14px] p-6 sm:p-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h3 className="text-2xl font-bold text-[#0b1a0b] tracking-tight">
              Grid Utility Dependency vs Solara Clean Independence
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              See the stark contrast between unpredictable utility price hikes and predictable solar ownership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Column 1: Traditional Grid Power (Negative) */}
            <div className="bg-white border border-[#f5c6cb] rounded-[10px] p-6 space-y-4 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-red-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-[6px] bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs">
                    ✕
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0b1a0b] text-sm">Traditional Utility Grid</h4>
                    <span className="text-[11px] text-red-600 font-medium">Rising Monopoly Costs</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-[6px] font-bold uppercase tracking-wider">
                  Status Quo
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-gray-700">
                <div className="flex items-start gap-2">
                  <XIcon className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Utility rates rising 6% to 12% year over year with zero consumer control</span>
                </div>
                <div className="flex items-start gap-2">
                  <XIcon className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>100% of money paid to the power company is lost forever (zero equity built)</span>
                </div>
                <div className="flex items-start gap-2">
                  <XIcon className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Vulnerable to severe grid blackouts, wildfires, and peak-hour brownout cuts</span>
                </div>
                <div className="flex items-start gap-2">
                  <XIcon className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Heavy reliance on fossil fuels, coal plants, and high carbon emissions</span>
                </div>
              </div>
            </div>

            {/* Column 2: Solara Clean Power (Positive) */}
            <div className="bg-white border border-[#1a5d1a] rounded-[10px] p-6 space-y-4 text-left shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#e2e8e2]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-[6px] bg-[#1a5d1a] text-white flex items-center justify-center font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0b1a0b] text-sm">Solara Clean Solar + Storage</h4>
                    <span className="text-[11px] text-[#1a5d1a] font-bold">Locked-in Energy Freedom</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-white bg-[#1a5d1a] px-2 py-0.5 rounded-[6px] font-bold uppercase tracking-wider">
                  Recommended
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-gray-700">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1a5d1a] shrink-0 mt-0.5 stroke-[3]" />
                  <span>Lock in your energy cost permanently at $0 / month after system payoff</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1a5d1a] shrink-0 mt-0.5 stroke-[3]" />
                  <span>30% Federal Tax Credit + boosts real estate value by +4.1% immediately</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1a5d1a] shrink-0 mt-0.5 stroke-[3]" />
                  <span>24/7 emergency battery backup keeps air conditioning, fridge & lights running</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1a5d1a] shrink-0 mt-0.5 stroke-[3]" />
                  <span>100% clean solar energy with 25-year guaranteed hardware performance</span>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-8 text-center">
            <button
              id="benefits-switch-cta-btn"
              type="button"
              onClick={onOpenQuoteModal}
              className="px-6 py-2.5 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-[10px] text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm cursor-pointer active:scale-[0.98]"
            >
              <span>Switch to Solar with $0 Down Today</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
