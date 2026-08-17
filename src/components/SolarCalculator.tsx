import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Sun, 
  BatteryCharging, 
  DollarSign, 
  TrendingDown, 
  Trees, 
  Zap, 
  ArrowRight, 
  Sparkles, 
  Check, 
  Building, 
  Home, 
  Percent, 
  Info 
} from 'lucide-react';

interface SolarCalculatorProps {
  onOpenQuoteWithDetails: (calcData: {
    propertyType: string;
    monthlyBill: number;
    systemSizeKw: number;
    panelsCount: number;
    annualSavings: number;
    totalSavings25Yr: number;
    batteryIncluded: boolean;
    federalCredit: number;
    estimatedCost: number;
  }) => void;
}

export const SolarCalculator: React.FC<SolarCalculatorProps> = ({ onOpenQuoteWithDetails }) => {
  const [propertyType, setPropertyType] = useState<'residential' | 'commercial' | 'industrial'>('residential');
  const [monthlyBill, setMonthlyBill] = useState<number>(240);
  const [sunHours, setSunHours] = useState<number>(5.0); // Average peak sun hours
  const [includeBattery, setIncludeBattery] = useState<boolean>(true);
  const [roofType, setRoofType] = useState<'shingle' | 'tile' | 'metal' | 'flat'>('shingle');

  // Mathematical Solar Engine Calculations
  const calculatedMetrics = useMemo(() => {
    const averageRateKwh = propertyType === 'residential' ? 0.22 : (propertyType === 'commercial' ? 0.17 : 0.15);
    const monthlyKwhConsumed = monthlyBill / averageRateKwh;
    const annualKwhConsumed = monthlyKwhConsumed * 12;

    // Sizing system to offset ~95% of usage based on sun hours & derating 0.85
    const dailyKwhNeeded = (annualKwhConsumed / 365) * 0.95;
    const rawKw = dailyKwhNeeded / (sunHours * 0.85);
    const systemSizeKw = Math.max(3.5, Number(rawKw.toFixed(1)));
    
    // Panel count (440W panels for res, 580W for com/ind)
    const panelWatts = propertyType === 'residential' ? 0.44 : 0.58;
    const panelsCount = Math.ceil(systemSizeKw / panelWatts);

    // Approximate cost estimate per Watt
    const wattRate = propertyType === 'residential' ? 2.65 : (propertyType === 'commercial' ? 2.20 : 1.95);
    const baseSolarCost = systemSizeKw * 1000 * wattRate;
    const batteryCost = includeBattery ? (propertyType === 'residential' ? 11500 : (propertyType === 'commercial' ? 26000 : 54000)) : 0;
    const grossCost = Math.round(baseSolarCost + batteryCost);

    // Federal Tax Credit (30% under Inflation Reduction Act)
    const federalCredit = Math.round(grossCost * 0.30);
    const netCost = grossCost - federalCredit;

    // Annual production in kWh
    const annualProductionKwh = systemSizeKw * sunHours * 365 * 0.85;

    // Annual savings factoring in utility rate escalations (estimated 3.5% yearly increase)
    const firstYearSavings = Math.round(Math.min(monthlyBill * 12 * 0.88, annualProductionKwh * averageRateKwh));
    
    // 25 year cumulative savings with 3.5% escalation
    let totalSavings25Yr = 0;
    let currentYrSaving = firstYearSavings;
    let totalUtilityCostWithoutSolar = 0;
    let currentUtilityBillYear = monthlyBill * 12;
    for (let yr = 1; yr <= 25; yr++) {
      totalSavings25Yr += currentYrSaving;
      currentYrSaving *= 1.035;
      totalUtilityCostWithoutSolar += currentUtilityBillYear;
      currentUtilityBillYear *= 1.035;
    }
    totalSavings25Yr = Math.round(totalSavings25Yr);
    totalUtilityCostWithoutSolar = Math.round(totalUtilityCostWithoutSolar);

    // Payback period
    const paybackYears = Number((netCost / firstYearSavings).toFixed(1));

    // Environmental metrics
    const annualCo2Tons = Number((annualProductionKwh * 0.0007).toFixed(1));
    const treesPlantedEquivalent = Math.round(annualCo2Tons * 24);

    // Estimated monthly solar loan payment ($0 down, 6.99% APR, 20 yrs)
    const monthlyLoan = Math.round((netCost * 0.00775));

    return {
      systemSizeKw,
      panelsCount,
      grossCost,
      federalCredit,
      netCost,
      firstYearSavings,
      totalSavings25Yr,
      totalUtilityCostWithoutSolar,
      paybackYears,
      annualCo2Tons,
      treesPlantedEquivalent,
      monthlyLoan,
      monthlySavingsNet: Math.max(0, monthlyBill - monthlyLoan)
    };
  }, [propertyType, monthlyBill, sunHours, includeBattery]);

  const handleLockEstimate = () => {
    onOpenQuoteWithDetails({
      propertyType,
      monthlyBill,
      systemSizeKw: calculatedMetrics.systemSizeKw,
      panelsCount: calculatedMetrics.panelsCount,
      annualSavings: calculatedMetrics.firstYearSavings,
      totalSavings25Yr: calculatedMetrics.totalSavings25Yr,
      batteryIncluded: includeBattery,
      federalCredit: calculatedMetrics.federalCredit,
      estimatedCost: calculatedMetrics.netCost
    });
  };

  return (
    <section id="calculator" className="py-16 sm:py-20 bg-[#f7f8f7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#e2e8e2] rounded-[10px] text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
            <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
            <span>Interactive Sizing & Savings Engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
            How Much Can You Save with Solar?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Adjust your monthly electricity expense and property details below to see instant estimated system sizing, 30% tax credits, and 25-year financial savings.
          </p>
        </div>

        {/* Main Calculator Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Inputs (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#e2e8e2] rounded-[14px] p-6 sm:p-8 space-y-7 shadow-sm text-left">
            
            {/* Input 1: Property Type Switcher (3 options) */}
            <div>
              <label className="block text-xs uppercase font-bold text-gray-500 tracking-wider mb-3">
                1. Select Property Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  id="calc-prop-residential"
                  type="button"
                  onClick={() => setPropertyType('residential')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[10px] border font-bold text-xs transition-all cursor-pointer ${
                    propertyType === 'residential'
                      ? 'bg-[#0b1a0b] border-[#0b1a0b] text-white shadow-sm'
                      : 'bg-[#f1f3f1] border-[#e2e8e2] text-gray-700 hover:text-black hover:border-gray-400'
                  }`}
                >
                  <Home className="w-4 h-4 text-[#f1c232]" />
                  <span>Residential</span>
                </button>

                <button
                  id="calc-prop-commercial"
                  type="button"
                  onClick={() => setPropertyType('commercial')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[10px] border font-bold text-xs transition-all cursor-pointer ${
                    propertyType === 'commercial'
                      ? 'bg-[#0b1a0b] border-[#0b1a0b] text-white shadow-sm'
                      : 'bg-[#f1f3f1] border-[#e2e8e2] text-gray-700 hover:text-black hover:border-gray-400'
                  }`}
                >
                  <Building className="w-4 h-4 text-[#f1c232]" />
                  <span>Commercial</span>
                </button>

                <button
                  id="calc-prop-industrial"
                  type="button"
                  onClick={() => setPropertyType('industrial')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-[10px] border font-bold text-xs transition-all cursor-pointer ${
                    propertyType === 'industrial'
                      ? 'bg-[#0b1a0b] border-[#0b1a0b] text-white shadow-sm'
                      : 'bg-[#f1f3f1] border-[#e2e8e2] text-gray-700 hover:text-black hover:border-gray-400'
                  }`}
                >
                  <Zap className="w-4 h-4 text-[#f1c232]" />
                  <span>Industrial / Microgrid</span>
                </button>
              </div>
            </div>

            {/* Input 2: Monthly Electricity Bill Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-wider">
                  2. Average Monthly Electric Bill
                </label>
                <span className="text-2xl font-black text-[#1a5d1a]">
                  ${monthlyBill}<span className="text-xs text-gray-500 font-normal">/mo</span>
                </span>
              </div>
              <input
                id="calc-bill-slider"
                type="range"
                min={propertyType === 'residential' ? 60 : (propertyType === 'commercial' ? 250 : 800)}
                max={propertyType === 'residential' ? 800 : (propertyType === 'commercial' ? 3500 : 8000)}
                step={propertyType === 'residential' ? 10 : 50}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2 bg-[#e2e8e2] rounded-sm appearance-none cursor-pointer accent-[#1a5d1a]"
              />
              <div className="flex justify-between text-[11px] text-gray-500 font-mono mt-1.5">
                <span>{propertyType === 'residential' ? '$60/mo' : (propertyType === 'commercial' ? '$250/mo' : '$800/mo')}</span>
                <span>{propertyType === 'residential' ? '$400/mo' : (propertyType === 'commercial' ? '$1,800/mo' : '$4,000/mo')}</span>
                <span>{propertyType === 'residential' ? '$800+/mo' : (propertyType === 'commercial' ? '$3,500+/mo' : '$8,000+/mo')}</span>
              </div>
            </div>

            {/* Input 3: Sunlight Region (Peak Sun Hours) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase font-bold text-gray-500 tracking-wider flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-[#1a5d1a]" />
                  3. Regional Sunlight Exposure (Peak Sun Hours)
                </label>
                <span className="text-sm font-bold text-[#1a5d1a] font-mono">
                  {sunHours} hrs/day
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Moderate Sun', hours: 4.2, desc: 'Pacific NW / Midwest' },
                  { label: 'High Sun', hours: 5.0, desc: 'California / East Coast' },
                  { label: 'Intense Sun', hours: 6.0, desc: 'Arizona / Texas / Florida' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSunHours(item.hours)}
                    className={`p-2.5 rounded-[10px] border text-left transition-all text-xs cursor-pointer ${
                      sunHours === item.hours
                        ? 'bg-[#0b1a0b] border-[#0b1a0b] text-white shadow-sm'
                        : 'bg-[#f7f8f7] border-[#e2e8e2] text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    <div className={`font-bold ${sunHours === item.hours ? 'text-[#f1c232]' : 'text-[#0b1a0b]'}`}>
                      {item.label}
                    </div>
                    <div className={`text-[10px] ${sunHours === item.hours ? 'text-gray-300' : 'text-gray-500'}`}>
                      {item.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Input 4: Battery Storage Option */}
            <div>
              <label className="block text-xs uppercase font-bold text-gray-500 tracking-wider mb-2">
                4. Backup Battery Storage (LiFePO4 PowerVault)
              </label>
              <div
                onClick={() => setIncludeBattery(!includeBattery)}
                className={`p-4 rounded-[10px] border flex items-center justify-between cursor-pointer transition-all ${
                  includeBattery
                    ? 'bg-[#f1f3f1] border-[#1a5d1a] text-[#0b1a0b]'
                    : 'bg-white border-[#e2e8e2] text-gray-500 hover:border-gray-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-[8px] ${includeBattery ? 'bg-[#1a5d1a] text-white' : 'bg-[#e2e8e2] text-gray-600'}`}>
                    <BatteryCharging className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0b1a0b] text-sm">
                      Include Smart LFP Battery Backup System
                    </div>
                    <div className="text-xs text-gray-500">
                      Sub-second blackout protection & Peak-hour tariff elimination
                    </div>
                  </div>
                </div>

                <div className={`w-5 h-5 rounded-[6px] border flex items-center justify-center transition-colors ${
                  includeBattery ? 'bg-[#1a5d1a] border-[#1a5d1a] text-white' : 'border-gray-400'
                }`}>
                  {includeBattery && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            </div>

            {/* Roof Material Selection */}
            <div>
              <label className="block text-xs uppercase font-bold text-gray-500 tracking-wider mb-2">
                5. Roof Surface Material
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'shingle', label: 'Composite Shingle' },
                  { id: 'tile', label: 'Clay / Concrete' },
                  { id: 'metal', label: 'Standing Seam' },
                  { id: 'flat', label: 'Flat / Membrane' }
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRoofType(r.id as any)}
                    className={`py-2 px-2 rounded-[8px] border text-center text-xs font-semibold transition-all cursor-pointer ${
                      roofType === r.id
                        ? 'bg-[#1a5d1a] border-[#1a5d1a] text-white'
                        : 'bg-[#f7f8f7] border-[#e2e8e2] text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic System Sizing & Estimated Financial Output (5 cols) */}
          <div className="lg:col-span-5 bg-[#0b1a0b] border border-[#1a5d1a]/30 rounded-[14px] p-6 sm:p-8 space-y-6 shadow-md text-white relative text-left">
            
            {/* Top Badge */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#f1c232]">
                Custom System Estimate
              </span>
              <span className="text-[10px] bg-[#1a5d1a] text-white px-2 py-0.5 rounded-[6px] font-bold uppercase tracking-wider">
                Tier-1 N-Type Setup
              </span>
            </div>

            {/* Recommended System Sizing Card */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-[10px] p-3.5 border border-white/10">
                <div className="text-xs text-gray-300 mb-1 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-[#f1c232]" /> Recommended Size
                </div>
                <div className="text-2xl font-black text-white font-mono">
                  {calculatedMetrics.systemSizeKw} <span className="text-xs font-normal text-gray-300 font-sans">kW DC</span>
                </div>
                <div className="text-[11px] text-gray-300 mt-1">
                  ~{calculatedMetrics.panelsCount} Tier-1 Modules
                </div>
              </div>

              <div className="bg-white/5 rounded-[10px] p-3.5 border border-white/10">
                <div className="text-xs text-gray-300 mb-1 flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5 text-[#f1c232]" /> 1st Year Savings
                </div>
                <div className="text-2xl font-black text-[#f1c232] font-mono">
                  ${calculatedMetrics.firstYearSavings.toLocaleString()}
                </div>
                <div className="text-[11px] text-gray-300 mt-1">
                  ~${Math.round(calculatedMetrics.firstYearSavings / 12)}/mo saved
                </div>
              </div>
            </div>

            {/* 25-Year Cumulative Savings Highlight */}
            <div className="bg-white/5 border border-white/15 rounded-[10px] p-4 text-center space-y-1">
              <div className="text-xs uppercase font-bold tracking-wider text-gray-300">
                Estimated 25-Year Net Utility Savings
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#f1c232] font-mono">
                ${calculatedMetrics.totalSavings25Yr.toLocaleString()}
              </div>
              <div className="text-[11px] text-gray-300 font-medium">
                Estimated Payback in <span className="text-white font-bold">{calculatedMetrics.paybackYears} years</span> • 100% Free Power After
              </div>
            </div>

            {/* Financial Breakdown List */}
            <div className="space-y-2.5 text-xs text-gray-300 pt-1">
              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-gray-400">Estimated Gross System Investment</span>
                <span className="font-semibold text-white font-mono">
                  ${calculatedMetrics.grossCost.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-white/10 text-[#f1c232] font-medium">
                <span className="flex items-center gap-1">
                  <Percent className="w-3.5 h-3.5 text-[#f1c232]" /> 30% Federal Clean Energy Tax Credit
                </span>
                <span className="font-mono font-bold">
                  -${calculatedMetrics.federalCredit.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-white/10">
                <span className="text-gray-400">Net Out-of-Pocket / Financed Balance</span>
                <span className="font-bold text-white font-mono text-sm">
                  ${calculatedMetrics.netCost.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-white/10 text-emerald-300 font-medium">
                <span>Estimated $0-Down Monthly Solar Loan</span>
                <span className="font-mono font-bold text-sm text-white">
                  ~${calculatedMetrics.monthlyLoan}/mo
                </span>
              </div>
            </div>

            {/* Eco Impact Badges */}
            <div className="grid grid-cols-2 gap-2 text-xs bg-white/5 p-3 rounded-[10px] border border-white/10">
              <div className="flex items-center gap-2">
                <Trees className="w-4 h-4 text-[#f1c232] shrink-0" />
                <div>
                  <div className="font-bold text-white">{calculatedMetrics.treesPlantedEquivalent} Trees</div>
                  <div className="text-[10px] text-gray-400">Planted equivalent / yr</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f1c232] shrink-0" />
                <div>
                  <div className="font-bold text-white">{calculatedMetrics.annualCo2Tons} Tons CO2</div>
                  <div className="text-[10px] text-gray-400">Emissions avoided / yr</div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              id="calc-lock-estimate-btn"
              type="button"
              onClick={handleLockEstimate}
              className="w-full py-3 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-[10px] shadow-sm flex items-center justify-center gap-2 text-sm sm:text-base transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Lock In This Estimate & Get Quote</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <div className="text-center">
              <span className="text-[11px] text-gray-400 flex items-center justify-center gap-1">
                <Info className="w-3 h-3 text-gray-400" />
                Zero obligation. Free 3D roof engineering layout included.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
