import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenQuoteModal: () => void;
  onNavigateToCalculator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal, onNavigateToCalculator }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Calculator', href: '#calculator', onClick: onNavigateToCalculator },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Slim Announcement Bar */}
      <div 
        id="top-announcement-bar" 
        className="bg-[#0b1a0b] text-slate-200 text-[12px] py-1.5 px-4 text-center border-b border-[#1a5d1a]/20 select-none"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <button
            onClick={onOpenQuoteModal}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer group"
          >
            <span>2026 Solar Incentive: Get 30% Federal Tax Credit</span>
            <span className="text-[#f1c232] font-medium group-hover:underline inline-flex items-center">
              → Learn More
            </span>
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <nav
        id="main-navbar"
        className={`transition-all duration-200 bg-white ${
          isScrolled
            ? 'border-b border-gray-200/80 shadow-xs py-3.5 backdrop-blur-md bg-white/95'
            : 'border-b border-gray-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: SOLARAENERGY Logo */}
          <a id="brand-logo-link" href="#" className="flex items-center gap-2 group shrink-0">
            <div className="w-6 h-6 bg-[#1a5d1a] rounded-[5px] flex items-center justify-center group-hover:bg-[#144714] transition-colors">
              <div className="w-2.5 h-2.5 border-[1.5px] border-[#f1c232] rotate-45"></div>
            </div>
            <span className="text-[15px] sm:text-base font-bold tracking-tight text-[#0b1a0b] uppercase font-sans">
              SOLARA<span className="text-[#1a5d1a]">ENERGY</span>
            </span>
          </a>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-8">
            {navLinks.map((link) => (
              <a
                id={`nav-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
                className="text-[13px] font-medium text-gray-600 hover:text-[#1a5d1a] transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right: Subtle Solar Calculator link + Single strong Get a Quote button */}
          <div className="hidden sm:flex items-center gap-5 shrink-0">
            <button
              id="navbar-calc-link"
              onClick={onNavigateToCalculator}
              className="text-[13px] font-medium text-gray-600 hover:text-[#1a5d1a] transition-colors cursor-pointer"
            >
              Solar Calculator
            </button>
            <button
              id="navbar-quote-btn"
              onClick={onOpenQuoteModal}
              className="bg-[#1a5d1a] hover:bg-[#144714] text-white px-4 py-2 rounded-[8px] text-[13px] font-semibold transition-all shadow-xs cursor-pointer active:scale-[0.98]"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-gray-700 hover:text-[#0b1a0b] hover:bg-gray-50 rounded-[6px] focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu-drawer"
            className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-5 mt-3 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150 text-left shadow-lg"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  id={`mobile-nav-link-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    if (link.onClick) {
                      e.preventDefault();
                      link.onClick();
                    }
                  }}
                  className="px-3 py-2 text-[14px] font-medium text-gray-700 hover:text-[#1a5d1a] hover:bg-gray-50 rounded-[6px]"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
              <button
                id="mobile-calc-link"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToCalculator();
                }}
                className="w-full py-2.5 px-3 text-[13px] font-medium text-gray-700 hover:text-[#1a5d1a] bg-gray-50 rounded-[8px] text-center cursor-pointer"
              >
                Solar Calculator
              </button>
              <button
                id="mobile-quote-cta"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full py-2.5 px-4 text-[13px] font-semibold text-white bg-[#1a5d1a] hover:bg-[#144714] rounded-[8px] text-center shadow-xs cursor-pointer active:scale-[0.98]"
              >
                Get a Quote
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

