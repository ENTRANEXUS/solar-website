import React, { useState } from 'react';
import { FAQ_DATA } from '../data/solarData';
import { HelpCircle, ChevronDown, Search, Sparkles } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'cost-financing', label: 'Cost & 30% Tax Credit' },
    { id: 'installation-roof', label: 'Roof & Installation' },
    { id: 'battery-storage', label: 'Battery & Blackouts' },
    { id: 'incentives-grid', label: 'Net Metering' },
  ];

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-[#f7f8f7] relative border-t border-[#e2e8e2]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#e2e8e2] rounded-[10px] text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
            <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
            <span>Got Questions? We Have Answers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Everything you need to know about solar panel efficiency, zero-down loans, 30% tax credits, and roof warranties.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              id="faq-search-input"
              type="text"
              placeholder="Search solar questions (e.g., tax credit, battery, roof leaks, warranty)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#e2e8e2] rounded-[10px] pl-11 pr-4 py-3 text-xs sm:text-sm text-[#0b1a0b] placeholder-gray-400 focus:outline-none focus:border-[#1a5d1a] transition-colors shadow-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {categories.map((cat) => (
              <button
                id={`faq-category-btn-${cat.id}`}
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#1a5d1a] text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:text-black border border-[#e2e8e2]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-[10px] border border-[#e2e8e2] text-gray-500 text-sm shadow-sm">
              No questions found matching "{searchQuery}". Please contact our solar advisors directly!
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  id={`faq-accordion-item-${faq.id}`}
                  key={faq.id}
                  className={`rounded-[10px] border transition-all duration-200 overflow-hidden text-left ${
                    isOpen
                      ? 'bg-white border-[#1a5d1a] shadow-sm'
                      : 'bg-white border-[#e2e8e2] hover:border-gray-300'
                  }`}
                >
                  <button
                    id={`faq-toggle-btn-${faq.id}`}
                    type="button"
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-[#0b1a0b] text-sm sm:text-base">
                      {faq.question}
                    </span>
                    <div className={`p-1 rounded-[6px] text-gray-600 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 bg-[#1a5d1a] text-white' : 'bg-[#f1f3f1]'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-[#e2e8e2] pt-4 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
