import React, { useState } from 'react';
import { PRODUCTS_DATA } from '../data/solarData';
import { Product } from '../types';
import { Sun, BatteryCharging, Zap, Car, ShieldCheck, ArrowRight, Eye, Sparkles } from 'lucide-react';

interface ProductsSectionProps {
  onSelectProductModal: (product: Product) => void;
  onOpenQuoteModal: () => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onSelectProductModal,
  onOpenQuoteModal,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'panels' | 'storage' | 'inverters' | 'ev-smart'>('all');

  const filteredProducts = PRODUCTS_DATA.filter((p) => {
    if (activeTab === 'all') return true;
    return p.category === activeTab;
  });

  const categoryIcons: { [key: string]: React.ReactNode } = {
    all: <Sparkles className="w-3.5 h-3.5" />,
    panels: <Sun className="w-3.5 h-3.5" />,
    storage: <BatteryCharging className="w-3.5 h-3.5" />,
    inverters: <Zap className="w-3.5 h-3.5" />,
    'ev-smart': <Car className="w-3.5 h-3.5" />,
  };

  return (
    <section id="products" className="py-16 sm:py-20 bg-white relative border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] text-[#1a5d1a] text-xs font-bold uppercase tracking-widest">
              <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
              <span>Tier-1 Hardware & Storage</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
              Solar Products & Precision Ecosystem
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              We exclusively deploy Bloomberg Tier-1 N-Type TOPCon panels, zero-risk LiFePO4 storage batteries, and ultra-fast microinverters built to outlast decades of harsh weather.
            </p>
          </div>

          {/* Category Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#f7f8f7] p-1.5 rounded-[10px] border border-[#e2e8e2] self-start md:self-auto shadow-inner">
            {[
              { id: 'all', label: 'All Products' },
              { id: 'panels', label: 'Solar Panels' },
              { id: 'storage', label: 'Battery Storage' },
              { id: 'inverters', label: 'Inverters' },
              { id: 'ev-smart', label: 'EV & Smart Hub' },
            ].map((tab) => (
              <button
                id={`product-tab-${tab.id}`}
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#1a5d1a] text-white shadow-sm'
                    : 'text-gray-600 hover:text-black hover:bg-[#e2e8e2]'
                }`}
              >
                {categoryIcons[tab.id]}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => (
            <div
              id={`product-card-${prod.id}`}
              key={prod.id}
              className="bg-[#f7f8f7] rounded-[14px] border border-[#e2e8e2] hover:border-[#1a5d1a] transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-sm hover:shadow-md"
            >
              <div>
                {/* Image Container with Badge */}
                <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                  {/* Badge */}
                  {prod.badge && (
                    <span className="absolute top-3 left-3 bg-[#f1c232] text-[#0b1a0b] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-[6px] shadow-sm">
                      {prod.badge}
                    </span>
                  )}

                  {/* Specs Quick Pills */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px]">
                    {prod.efficiency && (
                      <span className="bg-[#0b1a0b]/90 border border-white/20 text-[#f1c232] font-bold px-2 py-0.5 rounded-[6px] backdrop-blur-sm font-mono">
                        {prod.efficiency} Efficiency
                      </span>
                    )}
                    {prod.powerOutput && (
                      <span className="bg-[#0b1a0b]/90 border border-white/20 text-white font-semibold px-2 py-0.5 rounded-[6px] backdrop-blur-sm font-mono">
                        {prod.powerOutput}
                      </span>
                    )}
                    {prod.capacity && (
                      <span className="bg-[#0b1a0b]/90 border border-white/20 text-[#f1c232] font-bold px-2 py-0.5 rounded-[6px] backdrop-blur-sm font-mono">
                        {prod.capacity}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 sm:p-6 space-y-3 text-left">
                  <h3 className="text-lg font-bold text-[#0b1a0b] group-hover:text-[#1a5d1a] transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-gray-600 font-normal line-clamp-2 leading-relaxed">
                    {prod.description}
                  </p>

                  {/* Key Features Bullet List */}
                  <div className="pt-3 border-t border-[#e2e8e2] space-y-1.5">
                    {prod.features.slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-none bg-[#1a5d1a] rotate-45 shrink-0" />
                        <span className="truncate font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-5 sm:p-6 pt-0 flex items-center justify-between gap-3 border-t border-[#e2e8e2]/60 mt-4 pt-4 bg-white">
                <div className="flex items-center gap-1.5 text-[11px] text-gray-600">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1a5d1a]" />
                  <span className="truncate max-w-[120px] font-semibold">{prod.warranty.split(' ')[0]} Warranty</span>
                </div>

                <button
                  id={`view-specs-btn-${prod.id}`}
                  type="button"
                  onClick={() => onSelectProductModal(prod)}
                  className="px-3.5 py-1.5 rounded-[8px] bg-[#f7f8f7] hover:bg-[#1a5d1a] text-[#1a5d1a] hover:text-white border border-[#e2e8e2] hover:border-[#1a5d1a] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Tech Specs</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Hardware Quality Banner */}
        <div className="mt-12 bg-[#0b1a0b] text-white border border-[#1a5d1a]/40 rounded-[14px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-left shadow-sm">
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-[#f1c232]">✦</span> Need a Custom Engineered Commercial or Industrial Configuration?
            </h4>
            <p className="text-xs sm:text-sm text-gray-300">
              Our NABCEP master engineers build custom microgrid arrays, commercial carports, and utility-scale systems.
            </p>
          </div>
          <button
            id="product-custom-eng-btn"
            onClick={onOpenQuoteModal}
            className="shrink-0 px-5 py-2.5 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-[10px] text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
          >
            <span>Consult an Engineer</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
