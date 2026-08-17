import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/solarData';
import { Project } from '../types';
import { MapPin, Zap, ArrowRight, Eye, Sparkles, Building, Home, Trees } from 'lucide-react';

interface ProjectsShowcaseProps {
  onSelectProject: (project: Project) => void;
  onOpenQuoteModal: () => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  onSelectProject,
  onOpenQuoteModal,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (filterCategory === 'all') return true;
    return p.category === filterCategory;
  });

  return (
    <section id="projects" className="py-16 sm:py-20 bg-[#f7f8f7] relative overflow-hidden border-t border-[#e2e8e2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#e2e8e2] rounded-[10px] text-[#1a5d1a] text-xs font-bold uppercase tracking-widest shadow-sm">
              <div className="w-1.5 h-1.5 bg-[#1a5d1a] rotate-45"></div>
              <span>Real-World Installations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1a0b] tracking-tight">
              Featured Solar & Battery Projects
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Explore our portfolio of precision-engineered residential estates, commercial warehouses, vineyards, and off-grid microgrids.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-[10px] border border-[#e2e8e2] self-start md:self-auto shadow-sm">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'residential', label: 'Residential' },
              { id: 'commercial', label: 'Commercial' },
              { id: 'agricultural', label: 'Agricultural / Winery' },
            ].map((f) => (
              <button
                id={`project-filter-btn-${f.id}`}
                key={f.id}
                type="button"
                onClick={() => setFilterCategory(f.id)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-bold transition-all cursor-pointer ${
                  filterCategory === f.id
                    ? 'bg-[#1a5d1a] text-white shadow-sm'
                    : 'text-gray-600 hover:text-black hover:bg-[#f1f3f1]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              id={`project-card-${proj.id}`}
              key={proj.id}
              className="bg-white rounded-[14px] border border-[#e2e8e2] hover:border-[#1a5d1a] transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-md"
            >
              <div>
                {/* Project Image Box */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 bg-[#0b1a0b]/90 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-[6px] uppercase tracking-wider">
                    {proj.category}
                  </span>

                  {/* System Size Tag */}
                  <span className="absolute top-3 right-3 bg-[#f1c232] text-[#0b1a0b] text-[10px] font-bold px-2.5 py-0.5 rounded-[6px] shadow-sm uppercase tracking-wider font-mono">
                    {proj.systemSize}
                  </span>

                  {/* Location Tag */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-[#f1c232] font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{proj.location}</span>
                  </div>
                </div>

                {/* Info Details */}
                <div className="p-5 sm:p-6 space-y-3 text-left">
                  <h3 className="text-base font-bold text-[#0b1a0b] group-hover:text-[#1a5d1a] transition-colors line-clamp-1">
                    {proj.title}
                  </h3>
                  
                  {/* Quick Specs Grid */}
                  <div className="grid grid-cols-2 gap-2 bg-[#f7f8f7] p-3 rounded-[8px] border border-[#e2e8e2] text-xs">
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Annual Output</span>
                      <div className="font-bold text-[#0b1a0b] font-mono">{proj.annualProduction}</div>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Client Savings</span>
                      <div className="font-bold text-[#1a5d1a] font-mono">{proj.annualSavings}</div>
                    </div>
                  </div>

                  {/* Client Quote excerpt */}
                  <p className="text-xs text-gray-600 italic line-clamp-2 leading-relaxed">
                    "{proj.clientFeedback}"
                  </p>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-5 sm:p-6 pt-0 border-t border-[#e2e8e2]/60 mt-2 pt-4">
                <button
                  id={`view-project-details-${proj.id}`}
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  className="w-full py-2 bg-[#f7f8f7] hover:bg-[#1a5d1a] text-[#1a5d1a] hover:text-white border border-[#e2e8e2] hover:border-[#1a5d1a] rounded-[8px] text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Project Specs & Story</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-gray-600 mb-4 font-medium">
            Want to see how much solar power your specific address and roof angle can generate?
          </p>
          <button
            id="projects-request-assessment-btn"
            type="button"
            onClick={onOpenQuoteModal}
            className="px-6 py-2.5 bg-[#f1c232] hover:bg-[#d9ae2d] text-[#0b1a0b] font-bold rounded-[10px] text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm cursor-pointer active:scale-[0.98]"
          >
            <span>Request 3D Solar Blueprint for Your Roof</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

      </div>
    </section>
  );
};
