import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/solarData';
import { QuoteFormData } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Home, 
  Building, 
  BatteryCharging, 
  Zap, 
  Calendar 
} from 'lucide-react';

interface QuoteContactSectionProps {
  initialData?: Partial<QuoteFormData>;
}

export const QuoteContactSection: React.FC<QuoteContactSectionProps> = ({ initialData }) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: initialData?.fullName || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    propertyAddress: initialData?.propertyAddress || '',
    zipCode: initialData?.zipCode || '',
    propertyType: initialData?.propertyType || 'residential',
    monthlyElectricBill: initialData?.monthlyElectricBill || 220,
    roofType: initialData?.roofType || 'Composite Shingle',
    interestInBattery: initialData?.interestInBattery ?? true,
    preferredTimeline: initialData?.preferredTimeline || 'Immediately (Within 30 Days)',
    notes: initialData?.notes || '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white relative border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f7f8f7] border border-[#e2e8e2] rounded-sm text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
            <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
            <span>Free 3D Roof Engineering & Consultation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
            Ready to Switch to Solar?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Get your custom 3D solar blueprint, precise kWh production forecast, and zero-down financing options within 24 hours. Zero pressure, zero obligation.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Company Info Card & Coverage (5 cols) */}
          <div className="lg:col-span-5 bg-[#f7f8f7] border border-[#e2e8e2] rounded-sm p-6 sm:p-8 space-y-6 text-left shadow-sm">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-[#1a5d1a]">
                Direct Contact & Support
              </span>
              <h3 className="text-2xl font-extrabold text-[#0b1a0b] mt-1">
                Speak with a Master Solar Engineer
              </h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Have specific technical questions about high-voltage battery storage, commercial PPAs, or net metering rules? We are here to help.
              </p>
            </div>

            {/* Contact Details List */}
            <div className="space-y-3.5 text-xs sm:text-sm">
              <div className="flex items-start gap-3.5 p-3.5 rounded-sm bg-white border border-[#e2e8e2] shadow-sm">
                <div className="p-2 rounded-sm bg-[#1a5d1a] text-white shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Toll-Free Hotline</div>
                  <a
                    id="contact-phone-link"
                    href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`}
                    className="font-bold text-[#0b1a0b] hover:text-[#1a5d1a] transition-colors text-sm font-mono"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                  <div className="text-[11px] text-[#1a5d1a] font-medium mt-0.5">
                    Mon - Sat: 7am - 8pm PT
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-sm bg-white border border-[#e2e8e2] shadow-sm">
                <div className="p-2 rounded-sm bg-[#1a5d1a] text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Direct Inquiries & Quotes</div>
                  <a
                    id="contact-email-link"
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-bold text-[#0b1a0b] hover:text-[#1a5d1a] transition-colors text-sm"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <div className="text-[11px] text-gray-600 mt-0.5">
                    Fast response within 2 hours
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-sm bg-white border border-[#e2e8e2] shadow-sm">
                <div className="p-2 rounded-sm bg-[#1a5d1a] text-white shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Headquarters & Tech Center</div>
                  <div className="font-semibold text-[#0b1a0b] text-xs sm:text-sm">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications Badge */}
            <div className="pt-3 border-t border-[#e2e8e2] space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#1a5d1a]" />
                <span>Licensed CSLB #984210 • Class C-10 & C-46</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#1a5d1a]" />
                <span>$2,000,000 Liability Insured & Bonded</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Quote Request Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#f7f8f7] border border-[#e2e8e2] rounded-sm p-6 sm:p-8 text-left shadow-sm relative">
            
            {submitted ? (
              <div id="quote-submission-success" className="py-12 px-4 text-center space-y-5 animate-in zoom-in-95 duration-300">
                <div className="w-14 h-14 rounded-sm bg-[#1a5d1a] text-white flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-[#0b1a0b]">
                    Quote Request Received!
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#1a5d1a] font-bold">{formData.fullName}</span>! Our lead solar design engineer is conducting a satellite 3D roof analysis for <span className="text-[#0b1a0b] font-semibold">{formData.propertyAddress || formData.zipCode}</span>.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-sm border border-[#e2e8e2] max-w-md mx-auto text-left space-y-2 text-xs text-gray-700 shadow-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Selected Property:</span>
                    <span className="font-semibold text-[#0b1a0b] capitalize">{formData.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monthly Electric Bill:</span>
                    <span className="font-bold text-[#1a5d1a] font-mono">${formData.monthlyElectricBill}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Battery Storage:</span>
                    <span className="font-semibold text-[#0b1a0b]">{formData.interestInBattery ? 'Included (15.4 kWh)' : 'Panels Only'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Expected Delivery:</span>
                    <span className="font-bold text-[#1a5d1a]">Within 24 Hours</span>
                  </div>
                </div>

                <button
                  id="quote-submit-another-btn"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 rounded-sm border border-[#e2e8e2] bg-white text-xs font-bold text-gray-700 hover:text-black hover:border-gray-400 shadow-sm cursor-pointer"
                >
                  Submit Another Estimate Request
                </button>
              </div>
            ) : (
              <form id="quote-contact-form" onSubmit={handleSubmit} className="space-y-5">
                
                {/* Form Heading */}
                <div className="flex items-center justify-between pb-3 border-b border-[#e2e8e2]">
                  <h3 className="text-lg sm:text-xl font-bold text-[#0b1a0b]">
                    Step-by-Step Solar Estimate Form
                  </h3>
                  <span className="text-[10px] text-[#1a5d1a] font-bold bg-[#f1f8f1] border border-[#1a5d1a]/30 px-2.5 py-0.5 rounded-sm uppercase tracking-wider">
                    30% Tax Credit Included
                  </span>
                </div>

                {/* Property Type Radio */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, propertyType: 'residential' })}
                    className={`py-2.5 px-3 rounded-sm border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      formData.propertyType === 'residential'
                        ? 'bg-[#1a5d1a] border-[#1a5d1a] text-white shadow-sm'
                        : 'bg-white border-[#e2e8e2] text-gray-700 hover:text-black'
                    }`}
                  >
                    <Home className="w-3.5 h-3.5" /> Residential Home
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, propertyType: 'commercial' })}
                    className={`py-2.5 px-3 rounded-sm border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      formData.propertyType === 'commercial'
                        ? 'bg-[#1a5d1a] border-[#1a5d1a] text-white shadow-sm'
                        : 'bg-white border-[#e2e8e2] text-gray-700 hover:text-black'
                    }`}
                  >
                    <Building className="w-3.5 h-3.5" /> Commercial Property
                  </button>
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      id="quote-input-fullname"
                      type="text"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-white border border-[#e2e8e2] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      id="quote-input-email"
                      type="email"
                      required
                      placeholder="eleanor@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#e2e8e2] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                    />
                  </div>
                </div>

                {/* Phone & Zip Code Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="quote-input-phone"
                      type="tel"
                      required
                      placeholder="(555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#e2e8e2] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Property ZIP Code *
                    </label>
                    <input
                      id="quote-input-zip"
                      type="text"
                      required
                      placeholder="e.g. 92618"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="w-full bg-white border border-[#e2e8e2] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                    />
                  </div>
                </div>

                {/* Street Address */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Street Address (For Satellite 3D Roof Shading Analysis)
                  </label>
                  <input
                    id="quote-input-address"
                    type="text"
                    placeholder="123 Sunny Ridge Drive"
                    value={formData.propertyAddress}
                    onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })}
                    className="w-full bg-white border border-[#e2e8e2] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a]"
                  />
                </div>

                {/* Monthly Electric Bill & Battery checkbox */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Current Monthly Electric Bill ($)
                    </label>
                    <input
                      id="quote-input-bill"
                      type="number"
                      min="50"
                      max="10000"
                      value={formData.monthlyElectricBill}
                      onChange={(e) => setFormData({ ...formData, monthlyElectricBill: Number(e.target.value) })}
                      className="w-full bg-white border border-[#e2e8e2] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a] font-mono"
                    />
                  </div>

                  <div className="pt-4 sm:pt-6">
                    <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer select-none">
                      <input
                        id="quote-checkbox-battery"
                        type="checkbox"
                        checked={formData.interestInBattery}
                        onChange={(e) => setFormData({ ...formData, interestInBattery: e.target.checked })}
                        className="w-4 h-4 rounded text-[#1a5d1a] bg-white border-gray-300 focus:ring-0 accent-[#1a5d1a] cursor-pointer"
                      />
                      <span className="font-semibold text-[#0b1a0b]">Include 15.4 kWh Battery Backup</span>
                    </label>
                  </div>
                </div>

                {/* Preferred Timeline */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Target Installation Timeline
                  </label>
                  <select
                    id="quote-select-timeline"
                    value={formData.preferredTimeline}
                    onChange={(e) => setFormData({ ...formData, preferredTimeline: e.target.value })}
                    className="w-full bg-white border border-[#e2e8e2] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-[#0b1a0b] focus:outline-none focus:border-[#1a5d1a] cursor-pointer"
                  >
                    <option value="Immediately (Within 30 Days)">Immediately (Within 30 Days)</option>
                    <option value="1 - 3 Months">1 - 3 Months</option>
                    <option value="3 - 6 Months">3 - 6 Months</option>
                    <option value="Just Exploring Solar Pricing">Just Exploring Solar Pricing</option>
                  </select>
                </div>

                {/* Submit CTA Button */}
                <button
                  id="quote-form-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-sm text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Calculating 3D Solar Blueprint...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Request Free Custom Solar Blueprint</span>
                    </>
                  )}
                </button>

                <div className="text-center text-[11px] text-gray-500">
                  🔒 We respect your privacy. No spam, ever. Your information is strictly protected.
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
