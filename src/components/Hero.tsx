import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  BatteryCharging, 
  TrendingDown, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Layers,
  Activity,
  Award
} from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

interface HeroProps {
  onOpenQuoteModal: () => void;
  onNavigateToCalculator: () => void;
  onOpenVideoModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onOpenQuoteModal, 
  onNavigateToCalculator,
}) => {
  const [telemetryMode, setTelemetryMode] = useState<'day' | 'night'>('day');
  const [livePower, setLivePower] = useState(8.4);
  const [batteryLevel, setBatteryLevel] = useState(94);

  // Subtle real-time telemetry fluctuation animation
  useEffect(() => {
    const interval = setInterval(() => {
      if (telemetryMode === 'day') {
        setLivePower(Number((8.2 + Math.random() * 0.7).toFixed(2)));
        setBatteryLevel((prev) => (prev >= 98 ? 98 : Number((prev + 0.1).toFixed(1))));
      } else {
        setLivePower(0.0);
        setBatteryLevel((prev) => (prev <= 72 ? 88 : Number((prev - 0.2).toFixed(1))));
      }
    }, 2800);
    return () => clearInterval(interval);
  }, [telemetryMode]);

  return (
    <section id="hero" className="relative pt-20 sm:pt-24 pb-10 overflow-hidden bg-[#f7f8f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Geometric Split Showcase Banner */}
        <div className="rounded-[14px] overflow-hidden border border-[#e2e8e2] shadow-sm grid grid-cols-1 lg:grid-cols-12 bg-white">
          
          {/* Left Column: Deep Forest #0b1a0b Powerhouse (7 cols) */}
          <div className="lg:col-span-7 bg-[#0b1a0b] p-8 sm:p-12 lg:p-14 flex flex-col justify-center relative overflow-hidden text-left">
            {/* Geometric radial accent */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#1a5d1a] opacity-25 rounded-full -mr-40 -mt-40 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#f1c232] opacity-10 rounded-full -ml-32 -mb-32 pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
              {/* Gold Eyebrow Tag */}
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#f1c232] rotate-45"></div>
                <span className="text-[#f1c232] text-xs font-bold uppercase tracking-[0.2em]">
                  Sustainable Clean Energy Architecture
                </span>
              </div>

              {/* Main Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Power Your Future <br className="hidden sm:inline" />
                With <span className="text-[#f1c232]">Precision Solar.</span>
              </h1>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                Premium residential and commercial solar installations engineered for maximum efficiency, architectural elegance, and guaranteed 25-year return on investment.
              </p>

              {/* Key Highlights Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs text-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#f1c232] rounded-full flex items-center justify-center text-[#0b1a0b] text-[9px] font-black shrink-0">✓</div>
                  <span>$0-Down Financing</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#f1c232] rounded-full flex items-center justify-center text-[#0b1a0b] text-[9px] font-black shrink-0">✓</div>
                  <span>Tier-1 N-Type Panels</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#f1c232] rounded-full flex items-center justify-center text-[#0b1a0b] text-[9px] font-black shrink-0">✓</div>
                  <span>30% Federal Tax Credit</span>
                </div>
              </div>

              {/* Floating Stat Badges Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <div className="bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-1.5 rounded-[6px] backdrop-blur-md flex items-center gap-2 transition-all">
                  <span className="w-2 h-2 rounded-full bg-[#f1c232] animate-pulse"></span>
                  <span className="text-white font-black text-xs font-mono">5,000+</span>
                  <span className="text-gray-300 text-[11px]">Installations</span>
                </div>
                <div className="bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-1.5 rounded-[6px] backdrop-blur-md flex items-center gap-2 transition-all">
                  <Zap className="w-3.5 h-3.5 text-[#f1c232]" />
                  <span className="text-white font-black text-xs font-mono">25MW+</span>
                  <span className="text-gray-300 text-[11px]">Energy Generated</span>
                </div>
                <div className="bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-1.5 rounded-[6px] backdrop-blur-md flex items-center gap-2 transition-all">
                  <Award className="w-3.5 h-3.5 text-[#f1c232]" />
                  <span className="text-white font-black text-xs font-mono">10+ Years</span>
                  <span className="text-gray-300 text-[11px]">Experience</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  id="hero-explore-solutions-btn"
                  onClick={onNavigateToCalculator}
                  className="bg-[#f1c232] text-[#0b1a0b] px-6 py-2.5 rounded-[10px] font-bold text-xs sm:text-sm hover:bg-[#d9ae2d] transition-all flex items-center gap-2 shadow-sm cursor-pointer active:scale-[0.98]"
                >
                  <Zap className="w-4 h-4 fill-[#0b1a0b]" />
                  <span>Calculate Savings</span>
                </button>

                <button
                  id="hero-quote-modal-btn"
                  onClick={onOpenQuoteModal}
                  className="border border-white/40 text-white px-6 py-2.5 rounded-[10px] font-semibold text-xs sm:text-sm hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <span>Request Free Audit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Verified Trust Strip */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <span className="text-[#f1c232] font-bold">★★★★★</span>
                  <span className="font-semibold text-white">4.9 / 5.0</span>
                  <span className="text-gray-400">(14,800+ Roofs)</span>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-gray-300">
                  <ShieldCheck className="w-4 h-4 text-[#f1c232]" />
                  <span>NABCEP Certified Solar Engineers</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Signature Emerald #1a5d1a with Solar Cell Grid Matrix & Telemetry (5 cols) */}
          <div className="lg:col-span-5 bg-[#1a5d1a] p-6 sm:p-8 flex flex-col justify-between text-white relative overflow-hidden">
            
            {/* Geometric Solar Cell Matrix Pattern in Background */}
            <div className="grid grid-cols-4 gap-1.5 opacity-20 absolute inset-0 p-4 pointer-events-none">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="bg-black/40 rounded-sm h-full w-full"></div>
              ))}
            </div>

            {/* Top Warranty Header */}
            <div className="relative z-10 text-center pb-4 border-b border-white/15">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">25</span>
                <span className="text-lg font-bold text-[#f1c232] self-start mt-1 uppercase">YR</span>
              </div>
              <div className="text-xs uppercase tracking-[0.25em] font-extrabold text-[#f1c232]">
                Linear Warranty Guaranteed
              </div>
            </div>

            {/* Interactive Telemetry Widget */}
            <div className="relative z-10 my-4 bg-[#0b1a0b]/90 border border-white/20 rounded-[10px] p-4 text-left shadow-lg">
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#f1c232] uppercase tracking-wider text-[11px]">
                  <Activity className="w-3.5 h-3.5 text-[#f1c232] animate-pulse" />
                  <span>Telemetry Simulator</span>
                </div>

                <div className="flex items-center bg-black/40 p-0.5 rounded-[6px] text-[10px]">
                  <button
                    id="telemetry-mode-day"
                    onClick={() => setTelemetryMode('day')}
                    className={`px-2 py-0.5 rounded-[4px] font-bold transition-all cursor-pointer ${
                      telemetryMode === 'day'
                        ? 'bg-[#f1c232] text-[#0b1a0b]'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Day
                  </button>
                  <button
                    id="telemetry-mode-night"
                    onClick={() => setTelemetryMode('night')}
                    className={`px-2 py-0.5 rounded-[4px] font-bold transition-all cursor-pointer ${
                      telemetryMode === 'night'
                        ? 'bg-[#f1c232] text-[#0b1a0b]'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Night
                  </button>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white/5 p-2.5 rounded-[8px] border border-white/10">
                  <div className="flex items-center justify-between text-gray-300 text-[10px] uppercase font-bold">
                    <span>Generation</span>
                    <span className="text-[#f1c232] font-mono">LIVE</span>
                  </div>
                  <div className="text-xl font-black text-white mt-0.5 flex items-baseline gap-1">
                    {livePower} <span className="text-[10px] text-gray-300 font-normal">kW</span>
                  </div>
                  <div className="text-[10px] text-[#f1c232] mt-0.5">
                    {telemetryMode === 'day' ? '⚡ 100% Load Met' : '🌙 Standby Mode'}
                  </div>
                </div>

                <div className="bg-white/5 p-2.5 rounded-[8px] border border-white/10">
                  <div className="flex items-center justify-between text-gray-300 text-[10px] uppercase font-bold">
                    <span>LFP Battery</span>
                    <span className="text-gray-300 font-mono">15.4kWh</span>
                  </div>
                  <div className="text-xl font-black text-white mt-0.5 flex items-baseline gap-1">
                    {batteryLevel}% <span className="text-[10px] text-gray-300 font-normal">Stored</span>
                  </div>
                  <div className="text-[10px] text-gray-200 mt-0.5">
                    {telemetryMode === 'day' ? '🔋 Fast Charging' : '💡 Powering House'}
                  </div>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-300">
                <span>Offset: <strong className="text-white">92% Net Zero</strong></span>
                <span className="text-[#f1c232] font-bold">+$14.20 daily credit</span>
              </div>
            </div>

            {/* Bottom 3 Credentials */}
            <div className="relative z-10 space-y-2 text-left text-xs pt-2">
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 bg-[#f1c232] rounded-full flex items-center justify-center text-[#0b1a0b] text-[9px] font-black shrink-0">✓</div>
                <span className="text-white font-medium">Bloomberg Tier-1 Monocrystalline Tech</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 bg-[#f1c232] rounded-full flex items-center justify-center text-[#0b1a0b] text-[9px] font-black shrink-0">✓</div>
                <span className="text-white font-medium">Smart Microinverter Grid Monitoring</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 bg-[#f1c232] rounded-full flex items-center justify-center text-[#0b1a0b] text-[9px] font-black shrink-0">✓</div>
                <span className="text-white font-medium">Certified Master Solar Electricians</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
