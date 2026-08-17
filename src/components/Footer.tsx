import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/solarData';
import { 
  Sun, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Zap
} from 'lucide-react';

interface FooterProps {
  onOpenQuoteModal: () => void;
  onNavigateToCalculator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal, onNavigateToCalculator }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setTimeout(() => setNewsletterSuccess(false), 4000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer id="footer" className="bg-[#0b1a0b] border-t border-black text-gray-400 text-xs relative overflow-hidden">
      {/* Top CTA Banner */}
      <div className="border-b border-white/10 bg-[#0f240f] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Ready to Lock In 25 Years of Free Clean Power?
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm">
              Schedule your free 3D drone roof assessment and claim the 30% Federal Clean Energy Tax Credit today.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="footer-calc-btn"
              onClick={onNavigateToCalculator}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-[10px] transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-[0.98]"
            >
              <Zap className="w-4 h-4 text-[#f1c232]" />
              <span>Solar Calculator</span>
            </button>
            <button
              id="footer-quote-cta-btn"
              onClick={onOpenQuoteModal}
              className="px-5 py-2.5 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-[10px] shadow-sm transition-all flex items-center gap-1.5 cursor-pointer active:scale-[0.98]"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1: Brand Info (2 cols wide on desktop) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-[8px] bg-[#1a5d1a] border border-[#f1c232]/40 flex items-center justify-center shadow-sm">
                <Sun className="w-4 h-4 text-[#f1c232]" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white">
                  Solara <span className="text-[#f1c232] font-normal">Energy</span>
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">
                  Renewable Photovoltaics
                </span>
              </div>
            </a>

            <p className="text-gray-400 leading-relaxed text-xs max-w-sm">
              Solara Energy is a premier solar panel installer and energy storage integrator. We design, permit, and install high-yield N-Type solar microgrids with lifetime performance guarantees.
            </p>

            <div className="space-y-1.5 pt-2 text-[11px]">
              <div className="text-gray-300 font-semibold font-mono">{COMPANY_INFO.licenseNo}</div>
              <div className="flex items-center gap-2 text-[#f1c232] font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NABCEP Certified Solar Installation Professionals</span>
              </div>
            </div>
          </div>

          {/* Col 2: Solutions & Hardware */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Solar Products
            </h4>
            <ul className="space-y-2">
              <li><a href="#products" className="hover:text-[#f1c232] transition-colors">Helios-X 440W N-Type Panels</a></li>
              <li><a href="#products" className="hover:text-[#f1c232] transition-colors">Titan 580W Bifacial Modules</a></li>
              <li><a href="#products" className="hover:text-[#f1c232] transition-colors">PowerVault 15.4kWh LFP Battery</a></li>
              <li><a href="#products" className="hover:text-[#f1c232] transition-colors">Quantum-Sync Hybrid Inverters</a></li>
              <li><a href="#products" className="hover:text-[#f1c232] transition-colors">Solar-Sync 48A EV Charger</a></li>
              <li><a href="#products" className="hover:text-[#f1c232] transition-colors">Commercial Solar Carports</a></li>
            </ul>
          </div>

          {/* Col 3: Solar Services */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Services & Plans
            </h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-[#f1c232] transition-colors">Residential Rooftop Solar</a></li>
              <li><a href="#services" className="hover:text-[#f1c232] transition-colors">Commercial & Industrial Microgrids</a></li>
              <li><a href="#services" className="hover:text-[#f1c232] transition-colors">Whole-Home Battery Backup</a></li>
              <li><a href="#services" className="hover:text-[#f1c232] transition-colors">Solar Panel Cleaning & Maintenance</a></li>
              <li><a href="#pricing" className="hover:text-[#f1c232] transition-colors">$0-Down Solar Financing Options</a></li>
              <li><a href="#calculator" className="hover:text-[#f1c232] transition-colors">3D Solar Savings Calculator</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Rebate Updates */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Solar Rebate Alerts
            </h4>
            <p className="text-[11px] text-gray-400">
              Get notified when local utility solar incentives, SRECs, and state tax rebates change in your ZIP code.
            </p>

            <form onSubmit={handleNewsletter} className="space-y-2">
              <div className="relative">
                <input
                  id="newsletter-email-input"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/20 rounded-[8px] px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#f1c232]"
                />
              </div>
              <button
                id="newsletter-submit-btn"
                type="submit"
                className="w-full py-2 bg-[#1a5d1a] hover:bg-[#154a15] text-white font-bold rounded-[8px] text-xs transition-all cursor-pointer shadow-sm active:scale-[0.98]"
              >
                Subscribe for Rebate Alerts
              </button>
            </form>

            {newsletterSuccess && (
              <div className="text-[11px] text-[#f1c232] flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3 h-3" /> Subscribed successfully!
              </div>
            )}
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#faq" className="hover:text-gray-300">Privacy Policy</a>
            <span>•</span>
            <a href="#faq" className="hover:text-gray-300">Terms of Service</a>
            <span>•</span>
            <a href="#faq" className="hover:text-gray-300">Warranty Coverage</a>
            <span>•</span>
            <a href="#faq" className="hover:text-gray-300">Tax Credit Disclosure</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
