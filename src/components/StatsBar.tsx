import React from 'react';
import { COMPANY_STATS } from '../data/solarData';
import { Zap, Home, Shield, DollarSign, Award } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const icons = [
    <Zap className="w-4 h-4 text-[#1a5d1a]" key="zap" />,
    <Home className="w-4 h-4 text-[#1a5d1a]" key="home" />,
    <Shield className="w-4 h-4 text-[#1a5d1a]" key="shield" />,
    <DollarSign className="w-4 h-4 text-[#1a5d1a]" key="dollar" />,
    <Award className="w-4 h-4 text-[#1a5d1a]" key="award" />,
  ];

  return (
    <section id="stats-bar" className="bg-white border-y border-[#e2e8e2] py-6 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#e2e8e2]">
          {COMPANY_STATS.map((stat, idx) => (
            <div
              id={`stat-item-${idx}`}
              key={stat.label}
              className={`flex flex-col items-center text-center ${
                idx > 0 ? 'pt-4 md:pt-0' : ''
              } ${idx > 0 ? 'md:px-4' : 'md:pr-4'}`}
            >
              <div className="mb-2 w-8 h-8 rounded-sm bg-[#f7f8f7] border border-[#e2e8e2] flex items-center justify-center">
                {icons[idx % icons.length]}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-black text-[#0b1a0b] tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs font-bold text-[#1a5d1a] uppercase">
                  {stat.unit}
                </span>
              </div>
              <span className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
