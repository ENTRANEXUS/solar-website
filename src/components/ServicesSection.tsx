import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/solarData';
import { 
  Home, 
  Building2, 
  BatteryCharging, 
  Wrench, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  FileCheck, 
  Zap, 
  Compass
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenQuoteModal: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenQuoteModal }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_DATA[0].id);

  const selectedService: ServiceItem = 
    SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-5 h-5" />;
      case 'Building2':
        return <Building2 className="w-5 h-5" />;
      case 'BatteryCharging':
        return <BatteryCharging className="w-5 h-5" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      default:
        return <Zap className="w-5 h-5" />;
    }
  };

  const workflowSteps = [
    {
      step: '01',
      title: '3D Drone & Energy Audit',
      desc: 'High-resolution LiDAR drone scan models your roof pitch, shading angles, and annual sun harvest.'
    },
    {
      step: '02',
      title: 'Custom Engineering & Permits',
      desc: 'Master structural engineers draft blueprints, submit city permits, and handle 100% of HOA paperwork.'
    },
    {
      step: '03',
      title: '1-Day Master Installation',
      desc: 'Certified electricians mount Tier-1 panels, conduit, and inverter with zero mess and waterproof seals.'
    },
    {
      step: '04',
      title: 'Grid Interconnect & PTO',
      desc: 'Utility meter switch, Permission to Operate granted, and 24/7 cloud mobile monitoring activated.'
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-20 bg-[#f7f8f7] relative overflow-hidden border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#e2e8e2] rounded-sm text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
            <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
            <span>End-To-End Solar Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
            Residential & Commercial Clean Energy Solutions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            From single-family architectural homes to multi-megawatt commercial enterprise hubs, we deliver zero-hassle turnkey engineering with guaranteed energy yield.
          </p>
        </div>

        {/* Interactive Services Navigation Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {SERVICES_DATA.map((service) => {
            const isSelected = service.id === selectedServiceId;
            return (
              <button
                id={`service-nav-btn-${service.id}`}
                key={service.id}
                type="button"
                onClick={() => setSelectedServiceId(service.id)}
                className={`p-4 rounded-sm border text-left flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0b1a0b] border-[#0b1a0b] text-white shadow-sm'
                    : 'bg-white border-[#e2e8e2] text-gray-700 hover:text-black hover:border-gray-400'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-sm ${
                    isSelected ? 'bg-[#1a5d1a] text-white' : 'bg-[#f1f3f1] text-[#1a5d1a]'
                  }`}>
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${
                    isSelected ? 'bg-[#f1c232] text-[#0b1a0b]' : 'bg-[#f1f3f1] text-gray-600'
                  }`}>
                    {service.type}
                  </span>
                </div>
                <div className={`font-bold text-sm sm:text-base line-clamp-1 ${isSelected ? 'text-white' : 'text-[#0b1a0b]'}`}>
                  {service.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Service Detailed Showcase Card */}
        <div className="bg-white border border-[#e2e8e2] rounded-md p-6 sm:p-8 shadow-sm relative overflow-hidden text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Col: Service Info & Highlights (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a5d1a] uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5 text-[#f1c232]" /> {selectedService.highlight}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0b1a0b]">
                  {selectedService.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {selectedService.fullDesc}
                </p>
              </div>

              {/* Service Features Checklist */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  What's Included in Every Project:
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {selectedService.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#1a5d1a] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Metric & CTA Button */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e8e2]">
                <div>
                  <span className="text-xs text-gray-500">{selectedService.stats.label}</span>
                  <div className="text-xl sm:text-2xl font-black text-[#1a5d1a]">
                    {selectedService.stats.value}
                  </div>
                </div>

                <button
                  id="service-cta-quote-btn"
                  type="button"
                  onClick={onOpenQuoteModal}
                  className="px-6 py-2.5 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-sm text-xs sm:text-sm flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>Get Free Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Col: Service High-Res Image & Trust Badges (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-sm overflow-hidden border border-[#e2e8e2] shadow-sm h-80 w-full relative">
                <img
                  src={selectedService.imageUrl}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                
                {/* Floating Metric Badge */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#0b1a0b]/90 backdrop-blur-md p-3 rounded-sm border border-white/20 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#f1c232]" />
                    <span className="text-white font-bold">25-Year Full Coverage</span>
                  </div>
                  <span className="text-[#f1c232] font-bold">$0 Down Available</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4-Step Turnkey Solar Process Timeline */}
        <div className="mt-16 space-y-8 text-left">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-[#0b1a0b] tracking-tight">
              Our Hassle-Free 4-Step Installation Journey
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We handle every permit, structural stamp, and utility interconnection from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflowSteps.map((ws) => (
              <div
                id={`workflow-step-${ws.step}`}
                key={ws.step}
                className="bg-white border border-[#e2e8e2] rounded-sm p-5 space-y-3 relative group hover:border-[#1a5d1a] transition-all shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-[#1a5d1a] group-hover:text-[#0b1a0b] transition-colors font-mono">
                    {ws.step}
                  </span>
                  <div className="w-2 h-2 bg-[#1a5d1a] rotate-45" />
                </div>
                <h4 className="text-base font-bold text-[#0b1a0b]">
                  {ws.title}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {ws.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
