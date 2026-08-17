/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { SolarCalculator } from './components/SolarCalculator';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { QuoteContactSection } from './components/QuoteContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { ProjectModal } from './components/ProjectModal';
import { QuoteModal } from './components/QuoteModal';
import { Product, Project, PricingPlan } from './types';

export default function App() {
  // State for modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [quotePrefillData, setQuotePrefillData] = useState<any>(null);

  // Handlers
  const handleOpenGeneralQuote = () => {
    setQuotePrefillData(null);
    setIsQuoteModalOpen(true);
  };

  const handleOpenQuoteWithCalcData = (calcData: any) => {
    setQuotePrefillData(calcData);
    setIsQuoteModalOpen(true);
  };

  const handleSelectPricingPlan = (plan: PricingPlan) => {
    setQuotePrefillData({
      planName: `${plan.name} (${plan.systemSize})`,
      estimatedCost: plan.netPrice,
      federalCredit: plan.federalCreditAmount,
    });
    setIsQuoteModalOpen(true);
  };

  const handleSelectProductForQuote = (product: Product) => {
    setQuotePrefillData({
      productName: product.name,
    });
    setIsQuoteModalOpen(true);
  };

  const handleNavigateToCalculator = () => {
    const calcEl = document.getElementById('calculator');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f8f7] text-[#1a2e1a] selection:bg-[#1a5d1a] selection:text-white flex flex-col antialiased">
      {/* Fixed Navigation Bar */}
      <Navbar
        onOpenQuoteModal={handleOpenGeneralQuote}
        onNavigateToCalculator={handleNavigateToCalculator}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenQuoteModal={handleOpenGeneralQuote}
          onNavigateToCalculator={handleNavigateToCalculator}
        />

        {/* 2. Key Credibility Numbers Stats Bar */}
        <StatsBar />

        {/* 3. Interactive Solar Savings & Sizing Calculator */}
        <SolarCalculator
          onOpenQuoteWithDetails={handleOpenQuoteWithCalcData}
        />

        {/* 4. Solar Products & Solutions Showcase */}
        <ProductsSection
          onSelectProductModal={(product) => setSelectedProduct(product)}
          onOpenQuoteModal={handleOpenGeneralQuote}
        />

        {/* 5. Residential and Commercial Services */}
        <ServicesSection
          onOpenQuoteModal={handleOpenGeneralQuote}
        />

        {/* 6. Benefits of Solar Energy */}
        <BenefitsSection
          onOpenQuoteModal={handleOpenGeneralQuote}
        />

        {/* 7. Projects & Installations Showcase */}
        <ProjectsShowcase
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenQuoteModal={handleOpenGeneralQuote}
        />

        {/* 8. Pricing Packages & Financing Options */}
        <PricingSection
          onSelectPlan={handleSelectPricingPlan}
        />

        {/* 9. Customer Testimonials & Reviews */}
        <TestimonialsSection />

        {/* 10. About Us & Sustainability Credentials */}
        <AboutSection />

        {/* 11. Frequently Asked Questions */}
        <FaqSection />

        {/* 12. Contact Form & Company Information */}
        <QuoteContactSection />
      </main>

      {/* Footer Section */}
      <Footer
        onOpenQuoteModal={handleOpenGeneralQuote}
        onNavigateToCalculator={handleNavigateToCalculator}
      />

      {/* Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProductForQuote={handleSelectProductForQuote}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenQuoteModal={handleOpenGeneralQuote}
      />

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        prefillData={quotePrefillData}
      />
    </div>
  );
}
