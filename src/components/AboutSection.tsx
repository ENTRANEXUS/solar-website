import React from 'react';
import { COMPANY_INFO } from '../data/solarData';
import { ShieldCheck, Award, HeartHandshake, Leaf, Sun, Users, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white relative border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image & Experience Badge (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-[14px] overflow-hidden border border-[#e2e8e2] shadow-sm relative">
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80"
                alt="Solara Energy master solar engineering technicians"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Floating Experience Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#0b1a0b]/95 backdrop-blur-md p-4 rounded-[10px] border border-white/20 shadow-md flex items-center gap-4">
                <div className="w-12 h-12 rounded-[8px] bg-[#f1c232] text-[#0b1a0b] flex items-center justify-center font-black text-xl font-mono shrink-0">
                  15+
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white">Years of Solar Excellence</h4>
                  <p className="text-xs text-gray-300">Founded in {COMPANY_INFO.foundedYear} • 14,800+ Roofs</p>
                </div>
              </div>
            </div>

            {/* License Pill */}
            <div className="absolute -top-3 -right-3 bg-white border border-[#e2e8e2] px-3 py-1 rounded-[6px] text-[11px] font-bold text-[#0b1a0b] shadow-sm font-mono">
              <span>{COMPANY_INFO.licenseNo}</span>
            </div>
          </div>

          {/* Right Column: Mission & Credentials (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
              <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
              <span>About {COMPANY_INFO.name}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
              Pioneering Clean Energy Independence Since {COMPANY_INFO.foundedYear}
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              At Solara Energy, our mission is to make clean, resilient solar power accessible, affordable, and architecturally beautiful for every homeowner and enterprise. We reject low-grade generic panels and sub-contracted labor, providing 100% in-house master electricians, drone engineers, and dedicated 25-year monitoring specialists.
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#f7f8f7] p-4 rounded-[10px] border border-[#e2e8e2] space-y-2 hover:border-[#1a5d1a] transition-colors shadow-sm">
                <div className="flex items-center gap-2 text-[#1a5d1a] font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" /> In-House NABCEP Electricians
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Zero sub-contractors. Every roof is installed and sealed by certified master solar technicians.
                </p>
              </div>

              <div className="bg-[#f7f8f7] p-4 rounded-[10px] border border-[#e2e8e2] space-y-2 hover:border-[#1a5d1a] transition-colors shadow-sm">
                <div className="flex items-center gap-2 text-[#1a5d1a] font-bold text-sm">
                  <Award className="w-4 h-4" /> Bloomberg Tier-1 Exclusivity
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  We deploy only ultra-high efficiency N-Type TOPCon and LiFePO4 cells with proven 25-year lifespans.
                </p>
              </div>

              <div className="bg-[#f7f8f7] p-4 rounded-[10px] border border-[#e2e8e2] space-y-2 hover:border-[#1a5d1a] transition-colors shadow-sm">
                <div className="flex items-center gap-2 text-[#1a5d1a] font-bold text-sm">
                  <Leaf className="w-4 h-4" /> 1 Panel = 1 Tree Planted Pledge
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  For every solar panel mounted on your roof, we sponsor the reforestation of native trees across national parks.
                </p>
              </div>

              <div className="bg-[#f7f8f7] p-4 rounded-[10px] border border-[#e2e8e2] space-y-2 hover:border-[#1a5d1a] transition-colors shadow-sm">
                <div className="flex items-center gap-2 text-[#1a5d1a] font-bold text-sm">
                  <HeartHandshake className="w-4 h-4" /> Triple-Protection Guarantee
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Complete 25-year equipment warranty, 10-year roof watertightness seal, and guaranteed energy output index.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
