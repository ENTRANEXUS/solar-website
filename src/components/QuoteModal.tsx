import React, { useState } from 'react';
import { X, Send, CheckCircle2, Zap, ShieldCheck, Sun, Building, Home, Sparkles, Percent } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillData?: {
    propertyType?: string;
    monthlyBill?: number;
    systemSizeKw?: number;
    panelsCount?: number;
    annualSavings?: number;
    totalSavings25Yr?: number;
    batteryIncluded?: boolean;
    federalCredit?: number;
    estimatedCost?: number;
    planName?: string;
    productName?: string;
  };
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, prefillData }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [address, setAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div
      id="quote-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="quote-modal-card"
        className="bg-white border border-[#e2e8e2] rounded-[14px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6 text-left relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="quote-modal-close-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-500 hover:text-black hover:bg-[#f7f8f7] rounded-[8px] transition-colors cursor-pointer"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-[10px] bg-[#1a5d1a] text-white flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#0b1a0b]">
              Instant Solar Quote Request Confirmed!
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-[#1a5d1a] font-bold">{fullName}</span>. A master solar engineer has generated your initial estimate and will deliver your complete 3D rooftop design to <span className="text-[#0b1a0b] font-semibold">{email}</span> within 2 hours.
            </p>

            <button
              id="quote-modal-done-btn"
              onClick={onClose}
              className="px-6 py-2.5 bg-[#1a5d1a] hover:bg-[#154a15] text-white font-bold rounded-[10px] text-xs sm:text-sm cursor-pointer shadow-sm active:scale-[0.98]"
            >
              Back to Solara Home
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a5d1a] bg-[#f1f8f1] border border-[#1a5d1a]/30 px-2.5 py-0.5 rounded-[6px] mb-2 uppercase tracking-wider">
                <Sparkles className="w-3 h-3" /> Guaranteed 30% Tax Credit Lock-In
              </div>
              <h3 className="text-2xl font-extrabold text-[#0b1a0b]">
                Request Your Instant Solar Quotation
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Receive customized system sizing, $0 down financing terms, and complete roof blueprint.
              </p>
            </div>

            {/* If prefill data exists, show summary banner */}
            {prefillData && (
              <div className="bg-[#f7f8f7] p-3.5 rounded-[10px] border border-[#e2e8e2] text-xs space-y-1.5">
                <div className="flex justify-between font-medium">
                  <span className="text-gray-500">Selected Configuration:</span>
                  <span className="text-[#1a5d1a] font-bold">
                    {prefillData.planName || prefillData.productName || `${prefillData.systemSizeKw || '10.5'} kW Turnkey System`}
                  </span>
                </div>
                {prefillData.totalSavings25Yr && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Est. 25-Year Savings:</span>
                    <span className="text-[#1a5d1a] font-bold font-mono">
                      ${prefillData.totalSavings25Yr.toLocaleString()}
                    </span>
                  </div>
                )}
                {prefillData.federalCredit && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">30% Federal Incentive:</span>
                    <span className="text-[#1a5d1a] font-bold font-mono">
                      -${prefillData.federalCredit.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Form Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="modal-quote-name"
                  type="text"
                  required
                  placeholder="Eleanor Vance"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="modal-quote-email"
                  type="email"
                  required
                  placeholder="eleanor@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Phone Number *
                </label>
                <input
                  id="modal-quote-phone"
                  type="tel"
                  required
                  placeholder="(555) 123-4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Zip Code *
                </label>
                <input
                  id="modal-quote-zip"
                  type="text"
                  required
                  placeholder="92618"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Property Address (Optional for accurate satellite roof scan)
              </label>
              <input
                id="modal-quote-address"
                type="text"
                placeholder="450 Green Horizon Blvd"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
              />
            </div>

            <button
              id="modal-quote-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-[10px] text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50 active:scale-[0.98]"
            >
              {isSubmitting ? (
                <span>Generating Blueprint...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Receive My Custom Solar Proposal</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1a5d1a]" />
              <span>No spam guarantee • 100% confidential proposal</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
