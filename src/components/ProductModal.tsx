import React from 'react';
import { X, ShieldCheck, Zap, Award, CheckCircle2, FileText, ChevronRight } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProductForQuote: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onSelectProductForQuote,
}) => {
  if (!product) return null;

  return (
    <div
      id="product-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="product-modal-card"
        className="bg-white border border-[#e2e8e2] rounded-[14px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6 text-left relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="product-modal-close-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-500 hover:text-black hover:bg-[#f7f8f7] rounded-[8px] transition-colors cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="w-full sm:w-1/3 h-48 rounded-[10px] overflow-hidden bg-[#f7f8f7] border border-[#e2e8e2] shrink-0">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2 flex-1">
            {product.badge && (
              <span className="inline-block px-2.5 py-0.5 rounded-[6px] text-xs font-bold bg-[#f1f8f1] text-[#1a5d1a] border border-[#1a5d1a]/30 uppercase tracking-wider">
                {product.badge}
              </span>
            )}
            <h3 className="text-2xl font-extrabold text-[#0b1a0b] tracking-tight">
              {product.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#1a5d1a] font-bold">
              {product.tagline}
            </p>
            <p className="text-xs text-gray-600 leading-relaxed pt-1">
              {product.description}
            </p>
          </div>
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {product.efficiency && (
            <div className="bg-[#f7f8f7] p-3 rounded-[10px] border border-[#e2e8e2]">
              <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Peak Efficiency</span>
              <div className="text-lg font-bold text-[#1a5d1a] font-mono">{product.efficiency}</div>
            </div>
          )}
          {product.powerOutput && (
            <div className="bg-[#f7f8f7] p-3 rounded-[10px] border border-[#e2e8e2]">
              <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Power Output</span>
              <div className="text-lg font-bold text-[#0b1a0b] font-mono">{product.powerOutput}</div>
            </div>
          )}
          {product.capacity && (
            <div className="bg-[#f7f8f7] p-3 rounded-[10px] border border-[#e2e8e2]">
              <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Usable Storage</span>
              <div className="text-lg font-bold text-[#1a5d1a] font-mono">{product.capacity}</div>
            </div>
          )}
          <div className="bg-[#f7f8f7] p-3 rounded-[10px] border border-[#e2e8e2] col-span-2 sm:col-span-1">
            <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Warranty</span>
            <div className="text-xs font-bold text-[#0b1a0b] mt-1">{product.warranty}</div>
          </div>
        </div>

        {/* Features List */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
            Core Engineering Highlights
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {product.features.map((feat, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-gray-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#1a5d1a] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Data Sheet Specs Table */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#1a5d1a]" />
            Engineering Specifications Sheet
          </h4>
          <div className="bg-[#f7f8f7] rounded-[10px] border border-[#e2e8e2] overflow-hidden divide-y divide-[#e2e8e2] text-xs">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between px-4 py-2.5">
                <span className="text-gray-600 font-medium">{key}</span>
                <span className="text-[#0b1a0b] font-bold font-mono">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#e2e8e2]">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <ShieldCheck className="w-4 h-4 text-[#1a5d1a]" />
            <span>UL 61730 & IEEE 1547 Certified Hardware</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              id="product-modal-dismiss-btn"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 rounded-[10px] border border-[#e2e8e2] text-xs font-bold text-gray-700 hover:text-black hover:bg-[#f7f8f7] cursor-pointer active:scale-[0.98]"
            >
              Close
            </button>
            <button
              id="product-modal-quote-cta-btn"
              onClick={() => {
                onSelectProductForQuote(product);
                onClose();
              }}
              className="w-1/2 sm:w-auto px-5 py-2.5 rounded-[10px] bg-[#1a5d1a] hover:bg-[#154a15] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer active:scale-[0.98]"
            >
              <span>Add to Quote Request</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
