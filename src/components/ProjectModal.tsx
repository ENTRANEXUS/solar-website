import React from 'react';
import { X, MapPin, Zap, BatteryCharging, Leaf, Calendar, Quote, CheckCircle2, ChevronRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenQuoteModal: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenQuoteModal }) => {
  if (!project) return null;

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="project-modal-card"
        className="bg-white border border-[#e2e8e2] rounded-[14px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6 text-left relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="project-modal-close-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-500 hover:text-black hover:bg-[#f7f8f7] rounded-[8px] transition-colors cursor-pointer"
          aria-label="Close project showcase"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 sm:h-72 rounded-[10px] overflow-hidden bg-[#f7f8f7] border border-[#e2e8e2]">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-[6px] text-xs font-bold bg-[#1a5d1a] text-white uppercase tracking-wider shadow-sm font-mono">
              {project.category} Project
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-1.5 text-xs text-[#f1c232] font-medium mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{project.location}</span>
              <span>•</span>
              <Calendar className="w-3.5 h-3.5 ml-1" />
              <span>Completed {project.completionYear}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Technical Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#f7f8f7] p-3.5 rounded-[10px] border border-[#e2e8e2]">
            <span className="text-[11px] text-gray-500 flex items-center gap-1 font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-[#1a5d1a]" /> Capacity
            </span>
            <div className="text-base sm:text-lg font-black text-[#0b1a0b] font-mono mt-1">{project.systemSize}</div>
            <div className="text-[10px] text-gray-500">{project.panelsCount} Tier-1 Modules</div>
          </div>

          {project.batteryStorage && (
            <div className="bg-[#f7f8f7] p-3.5 rounded-[10px] border border-[#e2e8e2]">
              <span className="text-[11px] text-gray-500 flex items-center gap-1 font-bold uppercase tracking-wider">
                <BatteryCharging className="w-3.5 h-3.5 text-[#1a5d1a]" /> Battery
              </span>
              <div className="text-xs sm:text-sm font-bold text-[#1a5d1a] font-mono mt-1">{project.batteryStorage}</div>
              <div className="text-[10px] text-gray-500">Sub-second backup</div>
            </div>
          )}

          <div className="bg-[#f7f8f7] p-3.5 rounded-[10px] border border-[#e2e8e2]">
            <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">Production</span>
            <div className="text-base sm:text-lg font-black text-[#1a5d1a] font-mono mt-1">{project.annualProduction}</div>
            <div className="text-[10px] text-gray-600 font-bold">{project.annualSavings} Saved</div>
          </div>

          <div className="bg-[#f7f8f7] p-3.5 rounded-[10px] border border-[#e2e8e2]">
            <span className="text-[11px] text-gray-500 flex items-center gap-1 font-bold uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5 text-[#1a5d1a]" /> CO2 Offset
            </span>
            <div className="text-base sm:text-lg font-black text-[#1a5d1a] font-mono mt-1">{project.co2Offset}</div>
            <div className="text-[10px] text-gray-500">Clean offset / yr</div>
          </div>
        </div>

        {/* Client Testimonial Box */}
        <div className="bg-[#f7f8f7] border border-[#e2e8e2] rounded-[10px] p-5 relative space-y-2">
          <Quote className="w-8 h-8 text-[#1a5d1a]/20 absolute top-4 right-4" />
          <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed">
            "{project.clientFeedback}"
          </p>
          <div className="text-xs font-bold text-[#1a5d1a] pt-1">
            — {project.clientName}
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#e2e8e2]">
          <div className="text-xs text-gray-600 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1a5d1a]" />
            <span>Turnkey permits, 3D engineering & interconnection handled 100%</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              id="project-modal-close-action"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 rounded-[10px] border border-[#e2e8e2] text-xs font-bold text-gray-700 hover:text-black hover:bg-[#f7f8f7] cursor-pointer active:scale-[0.98]"
            >
              Close
            </button>
            <button
              id="project-modal-similar-quote-btn"
              onClick={() => {
                onClose();
                onOpenQuoteModal();
              }}
              className="w-1/2 sm:w-auto px-5 py-2.5 rounded-[10px] bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer active:scale-[0.98]"
            >
              <span>Build Similar System</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
